// seedStudents.js
import mongoose from 'mongoose';
import Student from './models/Student.js';
import bcrypt from 'bcryptjs';

const students = [ 
  
  {"rollNo":"24BIR001","name":"V S ABISANMETHA","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"abisanmethavs.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR002","name":"ABITHA RC","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"abitharc.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR003","name":"Arun Prabhakar D","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"arunprabhakard.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR004","name":"ARUNA.S.R","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"arunasr.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR005","name":"DHAKSHITHA.G","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"dhakshithag.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR006","name":"Dhanya R D","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"dhanyar.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR007","name":"K. Dharshan kumar","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kdharshankumar.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR008","name":"DHARSHINI A M","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"dharshinicam.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR009","name":"S.Divija","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"sdivija.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR010","name":"GANESH.J","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"ganeshj.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR011","name":"Gayathri V","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"gayathriv.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR012","name":"GIRINATH.S.D","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"girinaths.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR013","name":"GOPIKA M","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"gopikam.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR014","name":"GOWTHAM.A","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"gowthama.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR015","name":"GUHAN.G","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"guhang.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR016","name":"Hari prasanth","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"hariprasanth.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR017","name":"HARSHAVARTHAN. K. S","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"harshavarthanks.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR018","name":"HARSHENDRA.S","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"harshendras.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR019","name":"Hemant S","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"hemants.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR020","name":"Janani.C.V","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"jananicv.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR021","name":"jeevananthamp","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"jeevananthamp.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR022","name":"K. C. JOHISHKUMAR","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kcjohishkumar.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR023","name":"Kalaimukilan","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kalaimukilan.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR024","name":"kanishk M","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kanishkm.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR025","name":"KAVIYARAS C","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kaviyarasc.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR026","name":"K.S.KAVIYAVARSHINI","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kskaviyavarshini.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR027","name":"KOKULA ARTHI S","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kokulaarthis.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR028","name":"Kribasrenee S A","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"kribasreneesa.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR029","name":"Lakshana S","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"lakshanas.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR030","name":"MADHUMITHRA. A","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"madhumithraa.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR031","name":"MITHIRAN A","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"mithirana.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR032","name":"MOWMITHA V","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"mowmithav.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR033","name":"Nanthish","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"nanthish.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR034","name":"NIDHARSHANAA VR","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"nidharshnaavr.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR035","name":"Pavin s","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"pavins.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""},
  {"rollNo":"24BIR036","name":"Praneesh mk","deptId":"ct-ug","class":"B.Sc-IS","year":"II","email":"praneeshmk.24bir@kongu.edu","password":"student123","githubHandle":"","codeforcesHandle":""}
  

];

mongoose.connect('mongodb://localhost:27017/myDatabase', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const seedStudents = async () => {
  try {
    for (const s of students) {
      // hash password before saving
      const hashedPassword = await bcrypt.hash(s.password, 10);
      await Student.create({ ...s, password: hashedPassword });
    }
    console.log('Students added successfully');
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
};

seedStudents();
