const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.json());

const DOCTORS = [
    'Dr. Anjali Rao (Cardiology)',
    'Dr. Ravi Menon (Orthopedics)',
    'Dr. Sana Khan (Dermatology)'
];
const SLOTS = ['15 Dec, 10:00 AM','15 Dec, 11:00 AM','15 Dec, 12:00 PM','15 Dec, 02:00 PM'];

let appointments = [];
let apptNo = 1001;

app.get('/options',(req,res)=>{
  res.json({doctors:DOCTORS,slots:SLOTS});
});

app.get('/appointments',(req,res)=>{
  res.json(appointments);
});

app.post('/book',(req,res)=>{
  const {patientName,phone,doctor,slot} = req.body;

  if(!patientName || patientName.trim()===''){
    return res.status(400).json({title:'Check your details',message:'Patient name is required'});
  }
  if(!/^[0-9]{10}$/.test(phone)){
    return res.status(400).json({title:'Check your details',message:'Phone must be 10 digits'});
  }
  if(!DOCTORS.includes(doctor) || !SLOTS.includes(slot)){
    return res.status(400).json({title:'Check your details',message:'Choose a doctor and a time slot'});
  }

  for(let i=0;i<appointments.length;i++){
    if(appointments[i].doctor===doctor && appointments[i].slot===slot){
      const time = slot.split(', ')[1];
      return res.status(409).json({title:'Slot not available',message:time+' is already booked. Pick another slot.'});
    }
  }

  const appt = {id:'APT'+apptNo,patientName:patientName,phone:phone,doctor:doctor,slot:slot};
  appointments.push(appt);
  apptNo = apptNo + 1;

  res.status(201).json({title:'Appointment booked',message:'ID '+appt.id+' · '+doctor.split(' (')[0]+' · '+slot});
});

app.listen(5000,()=>console.log('Running on http://localhost:5000'));