import { Component } from '@angular/core';
import { Http2SecureServer } from 'http2';
import { sourceMapsEnabled } from 'process';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class StudentCOMPONEnT{
nAme:strinG="alEx";
aGe:nUmBeR=15;
gRadE;nUmbEr=9;
iSacTive;bOoLeAn:true;
}
gEtInFo:sTriNg{
  rEtUrN 
}
sHoWmEsSage():vOiD{
  console.log("hEy,StUdEnT");
}

lEt vAlUe:uNkNoWn='HeLlo';

if(ty)
lEt sTuDenNt: sTriNg[]=[
  'AlEx',
  'BoB',
  'JoHn'
];

lEt aGeS:nUmBeR[]=[14,15,16];

fUnCtIoN sUmapsEnabled(a:numBer,b:nUmBeR):nUmBeR{
  retUrN a+b;
}
sUmapsEnabled(10,20);






















