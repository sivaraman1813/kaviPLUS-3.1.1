
module.exports = function Teachersessiondata(teachersessiondata) {
  // old carts items
  this.items = teachersessiondata.items || {}; 
 // console.log("inside database");
 // console.log(this.items);
  //this.studentUN = oldStudentsessiondata.studentUN || {}; 
  // old cart has total qty
  //this.studentLN = oldStudentsessiondata.studentLN || {};
  // old cart has total price
  //this.studentPN = oldStudentsessiondata.studentPN || 0;
  // add item and product id
  this.add = function(teacherID, teacherUN, teacherPN, teacherCL, PageID, teacherCE, QuesID, teacherQN, teacherCS, totalQN, AttemptNO, Exertype ) {
   console.log(teacherUN);
    var storedItem = this.items[teacherID];
    // no such item
    if(!storedItem){
    storedItem = this.items[teacherID] = {teacherUN: teacherUN, teacherPN: teacherPN, teacherCL: teacherCL, PageID: PageID, teacherCE: teacherCE, QuesID: QuesID, teacherQN: teacherQN, teacherCS: teacherCS, totalQN: totalQN, AttemptNO: AttemptNO, Exertype: Exertype};  
  }
      storedItem.teacherPN = teacherPN;    
      storedItem.teacherCL = teacherCL;
      storedItem.PageID = PageID;
      storedItem.teacherCE = teacherCE;
      storedItem.QuesID = QuesID;
      storedItem.teacherQN = teacherQN;
      storedItem.teacherCS = teacherCS;
      storedItem.totalQN = totalQN;
      storedItem.AttemptNO = AttemptNO;
      storedItem.Exertype = Exertype;
  };

  this.setTeacherPN = function(teacherID, teacherPN) {

    var storedItem = this.items[teacherID];
         storedItem.teacherPN = teacherPN;     

  };

   this.setTeacherQN = function(teacherID, teacherQN) {

    var storedItem = this.items[teacherID];
         storedItem.teacherQN = teacherQN;     

  };

  this.setAttemptNO = function(teacherID, AttemptNO) {

    var storedItem = this.items[teacherID];
         storedItem.AttemptNO = AttemptNO;     

  };
  
  this.setExertype = function(teacherID, Exertype) {

    var storedItem = this.items[teacherID];
         storedItem.Exertype = Exertype;     

  };
  

  this.setStudenttotalQN = function(teacherID, totalQN) {

    var storedItem = this.items[teacherID];
         storedItem.totalQN = totalQN;     

  };

   this.setpageID = function(teacherID, PageID) {

    var storedItem = this.items[teacherID];
    // no such item
    //console.log(storedItem);
         storedItem.PageID = PageID;     

   };

 
  this.setquesID = function(teacherID, QuesID) {

    var storedItem = this.items[teacherID];
    // no such item
    //console.log(storedItem);
         storedItem.QuesID = QuesID;     

  };

  this.setTeacherCL = function(teacherID, teacherCL) {

    var storedItem = this.items[teacherID];
    // no such item
    //console.log(storedItem);
         storedItem.teacherCL = teacherCL;     

  };

  this.setTeacherCS = function(teacherID, teacherCS) {

    var storedItem = this.items[teacherID];
    // no such item
    //console.log(storedItem);
         storedItem.teacherCS = teacherCS;     

  };

  this.setTeacherCE = function(teacherID, teacherCE) {

    var storedItem = this.items[teacherID];
    // no such item
    //console.log(storedItem);
         storedItem.teacherCE = teacherCE;     

  };

  this.getTeacherUN = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return null;
    }else{
      return storedItem.teacherUN
    }
  };

  this.getTeacherCL = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return null;
    }else{
      return storedItem.teacherCL
    }
  };

  this.getTeacherCE = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return null;
    }else{
      return storedItem.teacherCE
    }
  };

  this.getTeacherCS = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return null;
    }else{
      return storedItem.teacherCS
    }
  };

  this.getTeacherPN = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.teacherPN
    }
  };

  this.getTeacherQN = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.teacherQN
    }
  };

  this.getAttemptNO = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.AttemptNO
    }
  };

  this.getExertype = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.Exertype
    }
  };

  this.getStudenttotalQN = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.totalQN
    }
  };
 
  this.getpageID = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.PageID
    }
  };

   this.getquesID = function(teacherID) {
   var storedItem = this.items[teacherID];
    if(!storedItem){
      return 0;
    }else{
      return storedItem.QuesID
    }
  };
  
};
  
