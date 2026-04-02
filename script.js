(function () {
  "use strict";

  var names = ["Yaakov", "John", "Jen", "Jason", 
               "Paul", "Frank", "Larry", "Paula", 
               "Laura", "Jim"];

  for (var i = 0; i < names.length; i++) {
    var name = names[i];
    if (name[0].toLowerCase() === "j") {
      $goodbye().sayGoodBye(name);
    } else {
      $hello().sayHello(name);
    }
  }
})();