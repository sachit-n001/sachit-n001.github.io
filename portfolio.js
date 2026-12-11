const $=s=>document.querySelector(s),{sin,cos,PI,exp}=Math,T=2*PI;
const projects=[
["AI / ML", "Audio Super-Resolution", "PyTorch · DDP · NVIDIA A100", "A Transformer estimates missing detail in low-resolution music. I trained it on up to eight GPUs and measured how much faster training became.", "I led the technical development of our audio model. I processed 150 songs into 17,604 pairs of two-second clips, each with an 8 kHz input and a 44.1 kHz target. I adapted nanoGPT to read patches of audio samples and predict a correction to the upsampled signal.", "I tested one, four and eight A100 GPUs on Perlmutter using PyTorch Distributed Data Parallel. Keeping the global batch size at 32 and training for 10 epochs, I cut training time from 62.5 to 19.6 minutes, a 3.19× speedup.", "https://github.com/sachit-n001/Audio-Super-Resolution-DDL"],
["Vision", "Touchless Game Controller", "OpenCV · MediaPipe · Python", "Players use one hand and a webcam to control games without holding a controller or wearing sensors.", "I worked on the gesture dataset and the recognition pipeline for our controller. I used OpenCV to process webcam frames and MediaPipe to locate 21 points on the hand. Those points describe the position of the palm and fingers so a classifier can recognize a pose and map it to a game command.", "I processed 5,811 images and checked why only 5,626 produced landmark files. The remaining 185 had no detected hand. I kept those cases separate from the labeled poses. At the Rutgers Engineering Expo, we demonstrated the controller with Tetris and Hollow Knight.", "https://github.com/SebFire/Capstone-Project"],
["Software", "RFID Weather Station", "Python · JavaScript · SQLite", "An RFID sensor measures local temperature. The dashboard shows how that reading compares with the weather report for the same area.", "I built the Google Weather integration for our station. I wrote a Python client to fetch temperature, humidity, conditions and “feels like” readings, then connected it to the dashboard with JavaScript. I added a location selector so visitors can compare the station with their own location or use the station’s coordinates.", "I cached weather responses for five minutes to avoid sending a new request on every refresh. I also checked the Celsius and Fahrenheit toggle so the dashboard compares both sources in the same units.", "https://github.com/anishshriram/518-rf-project"],
['Software','AI Voice Receptionist','Y2 Academy · APIs · Webhooks','Families can ask questions and book a meeting during a single call.','I connected a conversational agent to the academy’s scheduling tools. The agent collects structured student details and retrieves open meeting times while the caller is on the line.','The agent confirms the caller’s choice before booking a coordinator meeting, removing the need for a separate scheduling exchange.'],
['Vision','Panorama Stitching','SIFT · RANSAC · OpenCV','I built a Python tool that finds shared details in two photos, lines them up and blends them into one wide view.','I used RANSAC to find the matches that agreed on how the photos should line up. I warped the right image into the left image’s perspective, blended the overlap based on distance from each edge and cropped away empty borders.','On my full-resolution photos, 6,922 of 15,911 candidate matches agreed on the alignment. The result was a 7,360 × 4,250 panorama. Look closely at the TV and you can see a doubled edge. Blending smooths the transition, but a single transform can struggle to align objects at different depths.','https://github.com/sachit-n001/Panorama-Stitching'],
["Vision", "SIFT vs. ORB", "HPatches · Feature matching", "How quickly can a computer find the same details in two images after one has been rotated, resized, blurred or darkened?", "I researched how each algorithm describes a feature and interpreted the results of our 130 evaluations across five HPatches scenes. SIFT describes the direction of local brightness changes. ORB compares the brightness of pairs of pixels and stores the answers as bits.", "In our tests, ORB took 11–13 ms versus 64–70 ms for SIFT. With rotated images, ORB found more correct matches, while a larger share of SIFT’s matches were correct. I’d favor ORB when speed matters and test SIFT first when the image scale changes significantly."],
['Vision','3D Reconstruction','Python · NumPy · OpenCV','How much depth can I recover from two photos of my Xbox controller?','I marked 14 matching landmarks in both photos. I used the first eight, including the thumbsticks and face buttons, to estimate how the camera moved. I then triangulated the other six, including the audio jack and two edges of the D-pad.','The result is a sparse set of points in 3D. The distance between the two camera positions sets the scale. Small shifts in where I marked a button can change its estimated depth.','https://github.com/sachit-n001/Xbox-Controller-3D-Reconstruction'],
['AI / ML','Distributed nanoGPT','PyTorch · Slurm · CUDA','Exploring how to split a language model across multiple GPUs.','I trained a character-level baseline on Shakespeare text using an A100 GPU on Perlmutter. I then worked on separating model stages across devices.','The baseline reached a training loss of 0.8006 at step 4,900. The model-parallel work focused on keeping layers and their inputs on the same device at each stage.'],
['Software','Hiring Search Tool','Search · Saved queries','A search interface for returning to candidate searches.','I worked on a hiring tool that lets users save search criteria and return to them later.','Saved queries let someone repeat a search without reconstructing their filters each time.']
];
projects.push(['Software','AI Lead Management Automation','Y2 Academy · Facebook · Webhooks','A Facebook inquiry becomes a checked lead, a staff notification and a Google Sheets entry.','At Y2 Academy, I built and tested a workflow for Facebook lead submissions. A webhook passes the form data to the automation, which checks for missing information before staff follow up.','A complete submission triggers a staff notification and creates a row in Google Sheets. The example below shows how a missing contact field can interrupt that flow.']);
const controllerPhoto='<img class="expo-team" style="aspect-ratio:1.68;object-fit:cover;object-position:center 45%" src="controller-Xbox_2.webp" alt="Red Xbox controller photographed at an angle">';
const panoPhoto='<img class="expo-team" src="panorama-panorama.webp" alt="Stitched wide view of the room">';
const teamPhoto='<img class="expo-team" src="expo-team.webp" width="1852" height="1390" alt="Our four-person Rutgers team at the Touchless Game Controller booth">';
const slugs=projects.map(p=>'project/'+p[1].toLowerCase().replace(/[^a-z0-9]+/g,'-'));
projects.forEach(([cat,name,stack,desc,detail,result,url],i)=>{
 const b=document.createElement('a');b.className='project';b.dataset.cat=cat;b.href='#'+slugs[i];
 b.innerHTML='<canvas width="840" height="500" aria-hidden="true"></canvas><small>'+stack+'</small><h3>'+name+'</h3><p>'+desc+'</p><span class="link">View project</span>';
 $('.grid').append(b);
 if(i===1||i===4||i===6)b.firstChild.outerHTML=i===6?controllerPhoto:i===4?panoPhoto:teamPhoto;
 else art(b.firstChild.getContext('2d'),i);

});
for(let cat of ['All','AI / ML','Vision','Software']){
 let b=document.createElement('button');b.textContent=cat;b.setAttribute('aria-pressed',cat==='All');$('.filter').append(b);
 b.onclick=()=>{for(let x of $('.filter').children)x.setAttribute('aria-pressed',x===b);for(let x of $('.grid').children)x.hidden=cat!=='All'&&cat!==x.dataset.cat}
}
function art(c,i){
 c.fillStyle=['#101033','#ff633a','#86c5fb','#173931','#feeabb','#23202e','#d6e3fb','#462ca1','#c7edda','#202859'][i];c.fillRect(0,0,840,500)
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,T);c.fill()};
 const line=(points,color,w=2)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();for(let p of points)c.lineTo(...p);c.stroke()};
 if(i===0||i===3){
 for(let k=0;k<86;k++){let a=k/86;let pts=[];for(let x=0;x<=844;x+=3){let y=250+(i?1:1.25)*(105*sin(.013*x+3*a)+44*sin(.026*x+5*a)+20*cos(.04*x+a))*sin(PI*x/840)+65*(a-.5);pts.push([x,y])}line(pts,i?'hsla('+(110+a*65)+',95%,75%,.62)':'hsla('+(188+a*92)+',100%,69%,.8)',1.8)}
 }else if(i===1){
 for(let x=0;x<840;x+=28)for(let y=0;y<500;y+=28)dot(x,y,1.5,'#ffffff70');
 let pts=[[406,451],[326,378],[267,315],[207,285],[160,230],[315,236],[280,168],[256,110],[233,54],[392,208],[388,129],[386,69],[385,18],[469,223],[492,151],[508,94],[522,47],[536,262],[578,216],[610,177],[636,140]];
 for(let f of [[0,1,2,3,4],[1,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0],[0,5]])line(f.map(n=>pts[n]),'#251b24',7);
 pts.forEach(([x,y])=>{dot(x,y,14,'#1f1720');dot(x,y,9,'#fff7de')})
 }else if(i===2||i===4){
 dot(i===2?535:274,177,104,i===2?'#fffac9':'#ff7549');
 for(let j=0;j<135;j++){let p=[];for(let x=0;x<=845;x+=4)p.push([x,250+j*2.7+56*cos(x*.008+j*.017)+22*sin(.014*x-j*.023)]);line(p,i===2?'hsl(221,80%,'+(69-j*.4)+'%)':'hsl(163,46%,'+(53-j*.29)+'%)',4)}
 }else if(i===5){for(let n=0;n<38;n++){let x=30+300*(.5+.5*sin(n*3)),y=40+420*(.5+.5*cos(n*7));line([[x,y],[x+430,y*.68+60]],'#a495ff80');dot(x,y,6,'#fde997');dot(x+430,y*.68+60,6,'#aaffda')}}
 else if(i===9){
 for(let y of [130,370]){line([[180,250],[300,250],[475,y],[660,y]],'#91adff',7);dot(660,y,65,'#9df3dc');line([[635,y],[655,y+20],[686,y-17]],'#202859',9)}
 dot(180,250,75,'#b2bfff');for(let y of [225,250,275])line([[144,y],[216,y]],'#202859',7);
 }
 else if(i===8){for(let j=0;j<5;j++)line([[240,125+j*65],[610-j%2*125,125+j*65]],'#56a589',19);dot(460,210,103,'#c7edda');line([[530,284],[660,414]],'#183d35',27);c.strokeStyle='#183d35';c.stroke()}
 else for(let j=0;j<12;j++)for(let k=0;k<12;k++)for(let l=0;l<12;l++)dot(420+(j-k)*17,46+(j+k)*8+l*21,4,i===6?'#2246de':'#d6dbff')
}
const homePage=$('#home');
const knot=$('#knot'),ctx=knot.getContext('2d'),motion=$('#motion'),points=[];
for(let j=0;j<360;j++){
 let u=T*j/360,r=265+105*cos(3*u),x=r*cos(2*u),y=r*sin(2*u),z=133*sin(3*u);
 let dx=-315*sin(3*u)*cos(2*u)-2*y,dy=-315*sin(3*u)*sin(2*u)+2*x,dz=399*cos(3*u),len=Math.hypot(dx,dy,dz),xy=Math.hypot(dx,dy);
 for(let k=0;k<76;k++){let v=k*T/76,a=103*cos(v)/xy,b=103*sin(v)/len;points.push([x-dy*a-dx*dz*b/xy,y+dx*a-dy*dz*b/xy,z+b*xy])}
}
let angle=.22,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=null,last=0;
function draw(){
 ctx.clearRect(0,0,1100,930);
 let a=cos(angle),b=sin(angle);
 for(let [x,y,z] of points){let X=x*a-z*b,Z=z*a+x*b,Y=.87*y-.493*Z,d=.87*Z+.493*y,s=2.3+(d+500)*.0026;
 ctx.fillStyle='#133ff5';ctx.globalAlpha=.53+d*.00085;ctx.fillRect(550+X*1.08,463+Y*1.03,s,s)}
}
function tick(t){if(!homePage.hidden&&knot.getBoundingClientRect().bottom>0&&play&&drag===null&&t-last>48){angle+=.004;last=t;draw()}if(play)requestAnimationFrame(tick)}
function label(){motion.textContent=play?'II':'▶';motion.setAttribute('aria-label',play?'Pause rotation':'Start rotation')}
motion.onclick=()=>{play=!play;label();if(play)requestAnimationFrame(tick)};
knot.onpointerdown=e=>{drag=e.clientX;knot.setPointerCapture(e.pointerId)};
knot.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.01;drag=e.clientX;draw()}};
knot.onlostpointercapture=()=>drag=null;draw();label();if(play)requestAnimationFrame(tick)
const detailPage=$('#detail'),title=document.title;
const topics=['Distributed Deep Learning','Rutgers Engineering Capstone','Mobile Embedded Systems','AI Automation Internship','Machine Vision','Machine Vision','Machine Vision','Distributed Deep Learning','Software Engineering','Y2 Academy · AI Automation Internship'];
function chart(){
 return '<div class="plot"><strong>Training Time on NVIDIA A100 GPUs</strong><br><small>10 epochs · Global batch size of 32</small>'+
 [3752.97,2166.77,1175.35].map((seconds,i)=>'<div class="bar"><span>'+['1 GPU','4 GPUs','8 GPUs'][i]+'</span><i style="width:'+seconds/3752.97*100+'%"></i><span>'+(seconds/60).toFixed(1)+' min</span></div>').join('')+'</div>';
}
function resume(){
 return '<a href="#" class="link">Home</a><article class="resume"><a class="pill resume-pdf" href="Sachit-Nigam-Resume.pdf" target="_blank" rel="noopener">View Résumé (PDF)</a><h1>Sachit Nigam</h1><p>Machine Learning & Software Engineering · New Jersey<br><a href="mailto:sachitnigam11@gmail.com">sachitnigam11@gmail.com</a> · <a class="link" href="https://github.com/sachit-n001">GitHub</a> · <a class="link" href="https://www.linkedin.com/in/sachitn/">LinkedIn</a></p>'+
 '<h2>Education</h2><p><strong>Rutgers University, New Brunswick</strong><br>M.S. Machine Learning · Expected December 2027<br>B.S. Computer Engineering · May 2026</p>'+
 '<h2>Experience</h2>'+[...document.querySelectorAll('#experience article')].map(a=>'<strong>'+a.querySelector('h3').textContent+'</strong> · '+a.querySelector('small').textContent+'<p>'+a.querySelector('p').firstChild.textContent+'</p>').join('')+
 '<h2>Selected Projects</h2>'+[0,1,2].map(i=>'<p><a class="link" href="#'+slugs[i]+'">'+projects[i][1]+'</a> · '+projects[i][2]+'<br>'+projects[i][3]+'</p>').join('')+
 '<h2>RU SAPA Leadership</h2><p>As president and captain of Rutgers South Asian Performing Arts (RU SAPA), I led over 50 people, managed more than $30,000 in team funds and helped increase annual funding by about $10,000. We placed third at Legends 2026.</p>' +
 '<h2>Film Production</h2><p>I worked as a production assistant on multiple Netflix projects and coordinated and performed in RU SAPA’s dance sequence in <i>Best of the Best</i>.</p></article>';
}

const decks={0:['audio',16],2:['weather',9],5:['vision',17]};
function expoDemo(){
 return `<div class="expo-demo"><video controls playsinline preload="none" poster="expo-preview.jpg" width="720" height="1280" aria-label="Hand tracking at the Rutgers Engineering Expo" aria-describedby="demo-description" src="expo-demo.mp4"></video>
 <div><small>Rutgers Engineering Expo · 2026</small><h2>Hand Tracking in Action</h2>
 <p id="demo-description">Watch the outline on the laptop follow the player’s fingers. As the hand changes shape, the prediction at the top of the screen updates. Our software uses that prediction to choose a game command.</p>
 <a class="link" href="expo-demo.mp4" target="_blank" rel="noopener">Open Video · 33 Seconds</a>
 <img src="expo-arena.webp" width="499" height="374" loading="lazy" alt="Rows of student booths at the 2026 Rutgers Capstone Expo in Jersey Mike’s Arena"></div></div>`;
}
function extras(i){
 if(i===6)return `<h2>Two Views of My Xbox Controller</h2><div class="filter controller-tabs" role="group" aria-label="Controller photos"><button aria-pressed="true">Original Photos</button><button aria-pressed="false">Labeled Photos</button></div><div class="controller-pair"></div><p>Open either photo to zoom in. Switch to Labeled Photos and follow point 12 from the headphone jack in each view to its position in the plot.</p><h2>Explore the Reconstruction</h2><iframe title="Interactive controller landmarks" src="controller-viewer.html" style="width:100%;height:448px;border:0;border-radius:16px"></iframe><p><a class="link" href="controller-cloud.webp" target="_blank">View Original Plot With Camera Position</a></p><h2>Run It Yourself</h2><p>The VS Code workspace includes both photos, the saved camera calibration, the Python code and three tests. Open results/viewer.html to explore the points offline.</p><a class="pill" download href="controller-Controller-3D.zip">Download Python Project</a>`;

 if(i===4)return `<h2>From Two Photos to One</h2><div class="panos"><div class="filter" aria-label="Panorama stages"></div><div id="views"></div><p id="caption" aria-live="polite"></p></div><h2>Run It Yourself</h2><p>I combined feature detection, matching and stitching into one command. The download includes smaller copies of both photos, four tests and a guide. With these copies, the script kept 3,545 of 4,317 matches and produced a 2,808 × 1,532 panorama.</p><a class="pill" download href="panorama-Panorama-Stitching.zip">Download Python Project</a>`;
 if(i===1)return `<h2>Capstone Expo Poster</h2><p>Our poster walks through the accessibility goals, gesture recognition pipeline and game controls we demonstrated at Rutgers.</p>
 <a class="expo-poster link" target="_blank" rel="noopener" href="expo-poster.pdf"><img src="expo-poster.jpg" loading="lazy" width="1584" height="1188" alt="Touchless Game Controller senior design poster">Open Full-Size Poster (PDF)</a>`;
 if(decks[i]){
  const [dir,count]=decks[i],base='slides-'+dir+'-';
  return '<h2>Project Presentation</h2><div class="deck"><img src="'+base+'1.webp" alt="'+projects[i][1]+' slide 1"><div class="row"><button id="prev" disabled>Previous</button><span aria-live="polite">1 of '+count+'</span><button id="next">Next</button><a class="link" href="'+base+'presentation.pdf" target="_blank" rel="noopener">Open PDF</a></div></div>';
 }
 const y2='<a class="link" href="https://y2academyparsippany.org/" target="_blank" rel="noopener">Visit Y2 Academy Parsippany</a>';
 if(i===3)return '<h2>Y2 Academy Parsippany</h2><p>Call <a class="link" href="tel:+19735665193">(973) 566-5193</a> for Y2 Academy. If the AI receptionist answers, try asking “What SAT prep options do you offer?” You can explore the conversation without booking a meeting.</p>'+y2;
 if(i===9)return y2+'<div class="demo"><strong>Try a Sample Facebook Lead</strong><p>Choose a sample submission to see how the workflow handles it. This simulation runs in your browser. It doesn’t contact Y2 Academy or save any information.</p><div class="row"><button id="complete">Complete Lead</button><button id="missing">Missing Contact Info</button></div><output aria-live="polite">Choose a sample to begin.</output></div>';
 return '';
}
function bindExtras(i){
 if(i===6){
  const buttons=document.querySelectorAll('.controller-tabs button');
  function showViews(labeled){
   buttons.forEach((btn,n)=>btn.setAttribute('aria-pressed',String(n===labeled)));
   $('.controller-pair').innerHTML=[1,2].map(n=>{
    const src='controller-Xbox_'+n+(labeled?'_labeled':'')+'.webp';
    return '<a target="_blank" rel="noopener" href="'+src+'"><img src="'+src+'" alt="Xbox controller, view '+n+(labeled?' with 14 numbered landmarks':'')+'"></a>';
   }).join('');
  }
  buttons.forEach((btn,n)=>btn.onclick=()=>showViews(n));
  showViews(0);
 }
 if(i===4){
  const stages=[['Inputs',['left','right'],'The TV, table and ceiling fan appear in both views.'],['Keypoints',['sift_image1','sift_image2'],'The circles mark distinctive details detected by SIFT. Notice how many are on the patterned carpet.'],['Matches',['matches'],'Lines connect 100 candidate matches before RANSAC filters out inconsistent pairs.'],['Panorama',['panorama'],'The stitched result after blending and cropping. Open the image to inspect the overlap.']];
  const controls=$('.panos .filter');
  for(const [label,files,caption] of stages){
   const btn=document.createElement('button');btn.textContent=label;controls.append(btn);
   btn.onclick=()=>{
    for(const el of controls.children)el.setAttribute('aria-pressed',el===btn);
    $('#views').innerHTML=files.map(f=>'<a target="_blank" rel="noopener" href="panorama-'+f+'.webp"><img src="panorama-'+f+'.webp" alt="'+label+' · '+f+'"></a>').join('');
    $('#caption').textContent=caption;
   };
  }
  controls.firstElementChild.click();
 }
 if(decks[i]){
  const [dir,count]=decks[i];let n=1;
  function show(delta){
   n=Math.max(1,Math.min(count,n+delta));
   $('.deck img').src='slides-'+dir+'-'+n+'.webp';
   $('.deck img').alt=projects[i][1]+' slide '+n;
   $('.deck span').textContent=n+' of '+count;
   $('#prev').disabled=n===1;$('#next').disabled=n===count;
  }
  $('#prev').onclick=()=>show(-1);$('#next').onclick=()=>show(1);
 }
 if(i===9){
  $('#complete').onclick=()=>$('.demo output').textContent='Sample lead · Alex requested SAT prep information and provided an email. Validation passes. Staff would receive an alert and a new row would appear in Google Sheets.';
  $('#missing').onclick=()=>$('.demo output').textContent='Sample lead · Alex requested SAT prep information but left the contact fields blank. The check flags the missing information before the lead can move to follow-up.';
 }
}
const stories=[
 ['Restoring Missing Audio','An 8 kHz recording loses much of the high-frequency detail in music. Simply adding more samples fills the gaps between existing values. The model learns from higher-resolution recordings to estimate what those extra samples should sound like.','Building and Training the Model'],
 ['Playing Without a Physical Controller','For someone who finds it difficult to grip a controller and press several buttons at once, a hand pose can be an alternative input. The system tracks one hand at a time and lets players assign gestures to controls.','From Camera Frames to Game Commands'],
 ['Comparing Two Temperature Readings','A battery-powered tag sends readings to a USB receiver. A server records them in SQLite and feeds them to a dashboard. Seeing the sensor reading next to the local weather report helps explain how conditions in a backyard can differ from the regional forecast.','Connecting the Weather API'],
 ['A Call From a Parent','A family calling about test prep can ask about classes and arrange a meeting during the same conversation. The receptionist turns the caller’s answers into structured information for the coordinator.','Connecting Calls to Scheduling'],
 ['Finding the Overlap','A panorama needs the same scene to line up across two photos. I used SIFT to identify recognizable details and compared their closest and second-closest matches to filter out ambiguous pairs.','Aligning the Photos'],
 ['Recognizing the Same Scene','A panorama stitcher needs to recognize that a corner in one photo is the same corner in the next. I wanted to understand how often two common algorithms get those decisions right and how much time each takes.','Interpreting the Benchmarks'],
 ['Estimating Depth From Two Views','A single photograph shows where a point appears in the frame. A second viewpoint provides another line of sight, which makes it possible to estimate the point’s distance from the cameras.','Matching the Buttons'],
 ['Splitting a Language Model Across GPUs','The model learns to predict the next character in a passage. The engineering question was how to put different groups of layers on separate GPUs and pass intermediate results between them.','Building a Baseline'],
 ['Returning to a Search','Recruiters often revisit the same set of criteria as new candidates become available. The tool lets them reopen a search and run it again.','Working With Search Criteria'],
 ['From Facebook to Follow-Up','When someone requests information through a Facebook form, staff need a usable contact record. The workflow checks the submission and organizes the details for follow-up.','Building the Lead Pipeline']
];
function route(){
 const key=location.hash.slice(1),i=slugs.indexOf(key),isResume=key==='resume';
 const show=i>=0||isResume;
 detailPage.querySelector('video')?.pause();
 homePage.hidden=show;detailPage.hidden=!show;
 document.title=show?(isResume?'Résumé':projects[i][1])+' | Sachit Nigam':title;
 if(!show){
  if(['projects','experience','about','contact'].includes(key))document.getElementById(key).scrollIntoView({behavior:'instant'});
  else window.scrollTo({top:0,behavior:'instant'});
  return;
 }
 if(isResume)detailPage.innerHTML=resume();
 else{
  const [,name,stack,desc,detail,result,url]=projects[i],next=(i+1)%projects.length;
  detailPage.innerHTML='<a class="link" href="#projects">All Projects</a><div class="feature"><div><div class="meta">'+topics[i]+'</div><h1>'+name+'</h1><p class="lead">'+desc+'</p><small>'+stack+'</small>'+((i===4||i===6)&&url?'<div class="repo-action"><a class="pill" href="'+url+'" target="_blank" rel="noopener">View Code on GitHub ↗</a></div>':'')+'</div><canvas width="840" height="500" aria-hidden="true"></canvas></div>'+
  '<article class="story">'+(i===1?expoDemo():'')+'<h2>'+stories[i][0]+'</h2><p>'+stories[i][1]+'</p><h2>'+stories[i][2]+'</h2><p>'+detail+'</p>'+(i===0?chart():'')+'<h2>'+['Training Speed','Dataset and Demo','Implementation','Booking Flow','Results','Tradeoffs','What the Points Tell Us','Training Baseline','Saved Searches','How It Works'][i]+'</h2><p>'+result+'</p>'+(i===0?'<h2>What the Model Recovered</h2><p>I evaluated the model on 100 held-out clips. Average waveform error fell 47.74% compared with linear interpolation, but spectral distance rose from 16.91 to 20.63 dB. The predicted samples were closer to the original waveform overall, yet the frequency content was still harder to reproduce.</p>':'')+extras(i)+(url?'<a class="pill" href="'+url+'">View Code on GitHub</a>':'')+'</article><div class="row"><a href="#projects">All Projects</a><a class="link" href="#'+slugs[next]+'">Next · '+projects[next][1]+'</a></div>';
  bindExtras(i);
  if(i===1||i===4||i===6)detailPage.querySelector('canvas').outerHTML=i===6?controllerPhoto:i===4?panoPhoto:teamPhoto;
  else art(detailPage.querySelector('canvas').getContext('2d'),i);
 }
 const heading=detailPage.querySelector('h1');heading.tabIndex=-1;heading.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);route();
