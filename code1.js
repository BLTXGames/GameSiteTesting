gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.GDFloorObjects1= [];
gdjs.GameCode.GDFloorObjects2= [];
gdjs.GameCode.GDFloorObjects3= [];
gdjs.GameCode.GDScoreTextObjects1= [];
gdjs.GameCode.GDScoreTextObjects2= [];
gdjs.GameCode.GDScoreTextObjects3= [];
gdjs.GameCode.GDPlayerObjects1= [];
gdjs.GameCode.GDPlayerObjects2= [];
gdjs.GameCode.GDPlayerObjects3= [];
gdjs.GameCode.GDTimeTextObjects1= [];
gdjs.GameCode.GDTimeTextObjects2= [];
gdjs.GameCode.GDTimeTextObjects3= [];
gdjs.GameCode.GDProfileTextObjects1= [];
gdjs.GameCode.GDProfileTextObjects2= [];
gdjs.GameCode.GDProfileTextObjects3= [];


gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9898492);
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("Profile" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), "ProfileScore" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("Profile" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), "ProfileTime" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeNumberInJSONFile("Profile" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), "ProfileScore" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Profile" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), "ProfileTime" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ProfileSelect", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Delete");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.clearJSONFile("Profile" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}

}


};gdjs.GameCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ProfileText"), gdjs.GameCode.GDProfileTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.GameCode.GDScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("TimeText"), gdjs.GameCode.GDTimeTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTimeTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTimeTextObjects1[i].getBehavior("Text").setText("Time: " + runtimeScene.getScene().getVariables().getFromIndex(1).getAsString());
}
}
{for(var i = 0, len = gdjs.GameCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDScoreTextObjects1[i].getBehavior("Text").setText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{for(var i = 0, len = gdjs.GameCode.GDProfileTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDProfileTextObjects1[i].getBehavior("Text").setText("Profile: " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
}

}


};gdjs.GameCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__RepeatEveryXSeconds__Repeat.func(runtimeScene, "Time", 1, null);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}
}

}


};gdjs.GameCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.GameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPlayerObjects1[k] = gdjs.GameCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


};gdjs.GameCode.eventsList4 = function(runtimeScene) {

{


gdjs.GameCode.eventsList0(runtimeScene);
}


{


gdjs.GameCode.eventsList1(runtimeScene);
}


{


gdjs.GameCode.eventsList2(runtimeScene);
}


{


gdjs.GameCode.eventsList3(runtimeScene);
}


};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDFloorObjects1.length = 0;
gdjs.GameCode.GDFloorObjects2.length = 0;
gdjs.GameCode.GDFloorObjects3.length = 0;
gdjs.GameCode.GDScoreTextObjects1.length = 0;
gdjs.GameCode.GDScoreTextObjects2.length = 0;
gdjs.GameCode.GDScoreTextObjects3.length = 0;
gdjs.GameCode.GDPlayerObjects1.length = 0;
gdjs.GameCode.GDPlayerObjects2.length = 0;
gdjs.GameCode.GDPlayerObjects3.length = 0;
gdjs.GameCode.GDTimeTextObjects1.length = 0;
gdjs.GameCode.GDTimeTextObjects2.length = 0;
gdjs.GameCode.GDTimeTextObjects3.length = 0;
gdjs.GameCode.GDProfileTextObjects1.length = 0;
gdjs.GameCode.GDProfileTextObjects2.length = 0;
gdjs.GameCode.GDProfileTextObjects3.length = 0;

gdjs.GameCode.eventsList4(runtimeScene);
gdjs.GameCode.GDFloorObjects1.length = 0;
gdjs.GameCode.GDFloorObjects2.length = 0;
gdjs.GameCode.GDFloorObjects3.length = 0;
gdjs.GameCode.GDScoreTextObjects1.length = 0;
gdjs.GameCode.GDScoreTextObjects2.length = 0;
gdjs.GameCode.GDScoreTextObjects3.length = 0;
gdjs.GameCode.GDPlayerObjects1.length = 0;
gdjs.GameCode.GDPlayerObjects2.length = 0;
gdjs.GameCode.GDPlayerObjects3.length = 0;
gdjs.GameCode.GDTimeTextObjects1.length = 0;
gdjs.GameCode.GDTimeTextObjects2.length = 0;
gdjs.GameCode.GDTimeTextObjects3.length = 0;
gdjs.GameCode.GDProfileTextObjects1.length = 0;
gdjs.GameCode.GDProfileTextObjects2.length = 0;
gdjs.GameCode.GDProfileTextObjects3.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
