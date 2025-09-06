// ***************************
// FULL WORKING VERSION
// ***************************

// helloSpeaker object
var helloSpeaker = {
  speak: function(name) {
    console.log("Hello " + name);
  }
};

// byeSpeaker object
var byeSpeaker = {
  speak: function(name) {
    console.log("Good Bye " + name);
  }
};

// Main script wrapped in an IIFE
(function() {

  var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];

  for (var i = 0; i < names.length; i++) {

    // Get the first letter in lowercase
    var firstLetter = names[i].charAt(0).toLowerCase();

    // Decide whether to say Hello or Good Bye
    if (firstLetter === 'j') {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }

})();
