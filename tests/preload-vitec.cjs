// Test-only HTTP fixture. Never load this module for development or deployment.
if(process.env.CENTRAL_TEST_BUILD!=='1')throw new Error('Test fixture requires CENTRAL_TEST_BUILD=1');
const original=globalThis.fetch;
const future=new Date(Date.now()+7*86400000).toISOString();
const photoIds=['TEST-IMAGE-1','TEST-IMAGE-2','TEST-IMAGE-3'];
const properties=[1,2,3,4,5,6].map(i=>({id:`TEST-ESTATE-${i}`,status:{id:i>3?'4':'3'},streetAddress:`Testgatan ${i}`,price:3000000+i*100000,areaName:'Testområdet'}));
globalThis.fetch=async(input,init)=>{
 const url=new URL(typeof input==='string'?input:input instanceof URL?input.href:input.url);
 if(url.hostname!=='connect.maklare.vitec.net')return original(input,init);
 if(url.pathname==='/Image/GetImage')return new Response(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64'),{headers:{'content-type':'application/octet-stream'}});
 if(url.pathname==='/Estate/GetEstateList'){const body=JSON.parse(init.body);return Response.json([{housingCooperativeses:body.countyMunicipalityCode==='1480'?properties:[]}])}
 if(url.pathname==='/Estate/GetHousingCooperative'){
  const id=url.searchParams.get('estateId'),ref=properties.find(p=>p.id===id);if(!ref)return new Response(null,{status:404});
  return Response.json({estateId:id,advertiseOn:{homepage:true,documents:[{id:'TEST-DOC',name:'Årsredovisning',extension:'.pdf'}]},baseInformation:{livingSpace:53,monthlyFee:4047,commentary:"Avgiftsinformation från testets API",areaSource:"Areakälla från testets API",objectAddress:{streetAddress:ref.streetAddress,area:'Testområdet',city:'Göteborg'}},assignment:{status:ref.status,responsibleBroker:'TEST-BROKER'},description:{sellingHeading:'Test av en bostad med fullständig information',shortSellingDescription:'Den här texten kommer från testets API-svar.',longSellingDescription:'Längre bostadsbeskrivning från testets API-svar.\n\nAnvänds endast vid automatiserad verifiering.'},interior:{numberOfRooms:2,rooms:[{heading:'Kök',text:'Rumsbeskrivning från API.'}]},images:photoIds.map((imageId,orderNumber)=>({imageId,showImageOnInternet:true,orderNumber,category:'Interior',text:'Bostadsbild'})).concat([{imageId:'TEST-PLAN',showImageOnInternet:true,orderNumber:4,category:'Planritning',text:'Planritning'}]),price:{startingPrice:ref.price,finalPrice:ref.price+200000},association:{id:'TEST-ASSOCIATION',overridenDescriptions:{parking:'Parkering från objektets API-data'}},participationAndRepairFund:{indirectNetDebt:342000,indirectNetDebtComment:"Nettoskuldsättning från testets API"},operation:{sum:7900,electricity:4800},building:{buildingYear:'2022',buildingType:'Flerbostadshus'},floorAndElevator:{floor:17,totalNumberOfFloors:25,elevator:'Yes'},internetSettings:{bidSetting:'ShowBiddhistory'},bids:[{id:'B1',amount:3500000,dateAndTime:'2026-01-01T12:00:00Z',alias:'Budgivare 1'}]});
 }
 if(url.pathname==='/User/GetUser')return Response.json([{userId:'TEST-BROKER',userName:'Testmäklare',public:true,archived:false,publicPhonenumber:'031-10 88 13',emailAddress:'test@example.com'}]);
 if(url.pathname.startsWith('/Advertising/Association/'))return Response.json({id:'TEST-ASSOCIATION',name:'Testförening',descriptions:{generalAboutAssociation:'Föreningsinformation från API.',courtyard:'Gårdsplats från API.'},economy:{finances:'Ekonomi från API.'}});
 if(url.pathname.startsWith('/Viewing/'))return Response.json([{id:'TEST-VIEWING',startsAt:future,endsAt:future,showOnInternet:true,bookableFromInternet:true,timeSlots:[{id:'TEST-SLOT',startsAt:future,endsAt:future,participants:[]}]}]);
 throw new Error('Unexpected test API operation: '+url.pathname);
};
