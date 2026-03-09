using {my.sd as stud} from '../../db';

service functionandActionService {

    entity students as projection on stud.Student;

    // we can define with predetermined template how the object we want to return;
    function errorFuction()                                    returns {
        ok      : Boolean;
        message : String;
        echo    : String;
    };

    // we can define return as empty if we don't want to return anything or we want to return something customised
    function successFunction()                                 returns {};


    action   errorAction();
    action   successAction();


    // -------------------------------
    // NEW: Functions & Actions (4)
    // -------------------------------

    // 1) Function with parameters + return (read-only)
    function computeScore(name: String, age: Integer)          returns {
        ok      : Boolean;
        message : String;
        score   : Integer;
    };

    // 2) Function with parameters, no return (empty return)
    //    (Semantically odd for a function, but valid if you just want to trigger read-only checks)
    function checkEligibility(age: Integer, enrolled: Boolean) returns {};

    function me() returns {};


    // 3) Action with parameters + return (side effects allowed)
    action   upsertStudent(student: {
        name     : String;
        email    : String;
        enrolled : Boolean;
    })                                                         returns {
        id       : UUID;
        status   : String; // "created" | "updated"
        message  : String;
    };

    // 4) Action with parameters, no return
    action   sendNotification(targetEmail: String, subject: String, body: String);


}