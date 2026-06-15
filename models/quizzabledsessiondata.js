
module.exports = function Quizzabledsessiondata(quizzabledsessiondata) {
  // old carts items
  this.items = quizzabledsessiondata.items || {};
  // console.log("inside database");
  // console.log(this.items);
  //this.studentUN = oldStudentsessiondata.studentUN || {}; 
  // old cart has total qty
  //this.studentLN = oldStudentsessiondata.studentLN || {};
  // old cart has total price
  //this.studentPN = oldStudentsessiondata.studentPN || 0;
  // add item and product id
  this.add = function (studentID, studentUN, teacherUN, studentLN, studentPN, totalPN, studentEN, studentQN, exertotalQN, studentOM, studentBG, studentSC, studentTC, studentTS, studentEXRID, studentATMPT, correctANS, studentLANG, indicTTS, totalcrtAns, totalwrngAns, studentName, schoolname) {
    var storedItem = this.items[studentID];
    // no such item
    if (!storedItem) {
      storedItem = this.items[studentID] = { studentUN: studentUN, teacherUN: teacherUN, studentLN: studentLN, studentPN: studentPN, totalPN: totalPN, studentEN: studentEN, studentQN: studentQN, exertotalQN: exertotalQN, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, studentEXRID: studentEXRID, studentATMPT: studentATMPT, correctANS: correctANS, studentLANG: studentLANG, indicTTS: indicTTS, totalcrtAns: totalcrtAns, totalwrngAns: totalwrngAns, studentName: studentName, schoolname: schoolname };
    }
    storedItem.studentLN = studentLN;
    storedItem.studentPN = studentPN;
    storedItem.totalPN = totalPN;
    storedItem.studentEN = studentEN;
    storedItem.studentQN = studentQN;
    storedItem.exertotalQN = exertotalQN;
    storedItem.studentOM = studentOM;
    storedItem.studentBG = studentBG;
    storedItem.studentSC = studentSC;
    storedItem.studentTC = studentTC;
    storedItem.studentTS = studentTS;
    storedItem.studentEXRID = studentEXRID;
    storedItem.studentATMPT = studentATMPT;
    storedItem.correctANS = correctANS;
    storedItem.studentLANG = studentLANG;
    storedItem.indicTTS = indicTTS;
    storedItem.totalcrtAns = totalcrtAns;
    storedItem.totalwrngAns = totalwrngAns;
    storedItem.studentName = studentName;
    storedItem.schoolname = schoolname;
  };

  this.setStudentLN = function (studentID, studentLN, studentPN, totalPN) {
    var storedItem = this.items[studentID];
    // no such item

    storedItem.studentLN = studentLN;
    storedItem.studentPN = studentPN;
    storedItem.totalPN = totalPN;

  };

  this.setStudentEN = function (studentID, studentEN, studentQN, exertotalQN) {
    var storedItem = this.items[studentID];
    // no such item

    storedItem.studentEN = studentEN;
    storedItem.studentQN = studentQN;
    storedItem.exertotalQN = exertotalQN;

  };

  this.setStudentPN = function (studentID, studentPN) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentPN = studentPN;

  };
  this.setStudentcrtAns = function (studentID, totalcrtAns) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.totalcrtAns = totalcrtAns;

  };
  this.setStudentwngAns = function (studentID, totalwrngAns) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.totalwrngAns = totalwrngAns;

  };

  this.getStudentcrtAns = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.totalcrtAns
    }
  };

  this.getStudentwrngAns = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.totalwrngAns
    }
  };

  this.getStudentname = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentName
    }
  };

  this.getSchoolname = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.schoolname
    }
  };

  this.setStudentLANG = function (studentID, studentLANG) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentLANG = studentLANG;

  };
  this.setIndicTTS = function (studentID, indicTTS) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.indicTTS = indicTTS;

  };
  this.setStudentEXRID = function (studentID, studentEXRID) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentEXRID = studentEXRID;

  };

  this.setStudentATMPT = function (studentID, studentATMPT) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentATMPT = studentATMPT;

  };

  this.setCorrectANS = function (studentID, correctANS) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.correctANS = correctANS;

  };
  this.setStudentOM = function (studentID, studentOM) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentOM = studentOM;

  };

  this.setStudentBG = function (studentID, studentBG) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentBG = studentBG;

  };

  this.setStudentSC = function (studentID, studentSC) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentSC = studentSC;

  };

  this.setStudentTC = function (studentID, studentTC) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentTC = studentTC;

  };

  this.setStudentTS = function (studentID, studentTS) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentTS = studentTS;

  };

  this.setStudentQN = function (studentID, studentQN) {

    var storedItem = this.items[studentID];
    // no such item
    //console.log(storedItem);
    storedItem.studentQN = studentQN;

  };

  this.getStudentUN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return null;
    } else {
      return storedItem.studentUN
    }
  };

  this.getteacherUN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return null;
    } else {
      return storedItem.teacherUN
    }
  };

  this.getStudentPN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentPN
    }
  };

  this.getStudentOM = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentOM
    }
  };

  this.getStudentBG = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentBG
    }
  };

  this.getStudentSC = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentSC
    }
  };

  this.getStudentTC = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentTC
    }
  };

  this.getStudentTS = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentTS
    }
  };

  this.getStudentQN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentQN
    }
  };

  this.getStudentLANG = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return null;
    } else {
      return storedItem.studentLANG
    }
  };
  this.getIndicTTS = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.indicTTS
    }
  };
  this.getStudentLN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return null;
    } else {
      return storedItem.studentLN
    }
  };

  this.getStudentEN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return null;
    } else {
      return storedItem.studentEN
    }
  };

  this.getStudentEXRID = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return null;
    } else {
      return storedItem.studentEXRID
    }
  };

  this.getStudentATMPT = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.studentATMPT
    }
  };

  this.getCorrectANS = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.correctANS
    }
  };

  this.getStudenttotalPN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.totalPN
    }
  };

  this.getStudentexertotalQN = function (studentID) {
    var storedItem = this.items[studentID];
    if (!storedItem) {
      return 0;
    } else {
      return storedItem.exertotalQN
    }
  };

};

