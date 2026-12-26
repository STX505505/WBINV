// Frame numbers are zero-based. End = next start, or EP.seconds * 30.
// Replace both sample beats with the researched episode. One beat per copy change.
const shots = [
  {start:0, scene:'parcel', title:['ส่งของหนึ่งกล่อง','ใครได้เงิน?'],
   caption:['ร้านจ่ายค่าส่ง','ให้บริษัทขนส่ง'], evidence:'parcel',
   action:'พัสดุติดเทปเหลืองตกลงบนสายพาน', handoff:'กล่องเคลื่อนไปทางขวา', sound:'เบาจังหวะลงตอนกล่องแตะสายพาน'},
  {start:EP.seconds*15, scene:'route', sourceColor:'#fff5d9', title:['จากร้านถึงบ้าน','รถวิ่งไกลแค่ไหน?'],
   caption:['ถ้าส่งหลายกล่องในซอยเดียว','ต้นทุนต่อกล่องจะลดไหม?'], evidence:'parcel',
   action:'พัสดุใบเดิมเคลื่อนไปถึงประตูบ้าน', handoff:'จบที่กล่องใบเดิม', sound:'ทิ้งท้ายให้มีเวลาอ่าน'}
]
