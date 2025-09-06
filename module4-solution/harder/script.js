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
