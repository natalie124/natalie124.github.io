// Воспоминания о путешествиях. Карта маршрута и пара старых чемоданов.
function furnish63({view,pi,pine,clay,sage,suitcases,
 panel,print,landscape,pot,breakfast,armchair,paperLight,
 rug,lowBed,sideWardrobe}){
 lowBed(.934,2.713,clay)
 sideWardrobe(.292,5.753,pine)
 rug(1.403,4.21,2.484,2.671)
 landscape(.942,2.044,2.664,1.261,.833,0,false)
 pot(1.01,.738,6.598,.087)
 suitcases()
 // Дорожный дневник на стене над чемоданами.
 panel(2.948,1.469,-1.216,.568,.768,-pi/2,c=>{
  c.fillStyle='#6b402c';c.fillRect(0,0,.568,.768)
  c.fillStyle='#f6e1ba';c.fillRect(.017,.017,.534,.734)
  for(let j=0;j<36;j++){
   c.strokeStyle=['#e2c893','#acb58c','#a1bcc0'][Math.floor(j/12)]
   c.lineWidth=.003;c.beginPath()
   for(let i=0;i<48;i++)c.lineTo(.045+.01*i,.097+.016*j+.044*Math.sin(i*.17+j*.14)+.022*Math.cos(i*.37-j*.2))
   c.stroke()
  }
  const stops=[[.099,.614],[.246,.454],[.192,.334],[.391,.247],[.452,.127]]
  c.strokeStyle='#8e402b';c.lineWidth=.006;c.beginPath()
  for(const [u,v] of stops)c.lineTo(u,v)
  c.stroke();c.fillStyle='#974533'
  for(const [u,v] of stops){c.beginPath();c.arc(u,v,.017,0,2*pi);c.fill()}
 })
 view(1,'В дорогу',[1.322,1.21,-2.387,2.608,.658,-1.635,67])
 breakfast(.598,-2.497,.42,clay)
 paperLight(.598,-2.497,1.933,.234)
 print(.014,1.56,-2.475,.843,1.123,pi/2,'photo',1)
 armchair(2.459,-2.494,pine,1.57)
 view(3,'У торца',[1.346,1.464,-1.089,1.929,1.005,-2.839,77])
}
