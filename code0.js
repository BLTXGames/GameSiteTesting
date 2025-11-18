gdjs.ProfileSelectCode = {};
gdjs.ProfileSelectCode.localVariables = [];
gdjs.ProfileSelectCode.idToCallbackMap = new Map();
gdjs.ProfileSelectCode.GDProfileButtonObjects1= [];
gdjs.ProfileSelectCode.GDProfileButtonObjects2= [];


gdjs.ProfileSelectCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ProfileButton"), gdjs.ProfileSelectCode.GDProfileButtonObjects1);
{for(var i = 0, len = gdjs.ProfileSelectCode.GDProfileButtonObjects1.length ;i < len;++i) {
    gdjs.ProfileSelectCode.GDProfileButtonObjects1[i].SetLabelTextOp("Profile " + gdjs.ProfileSelectCode.GDProfileButtonObjects1[i].getVariables().getFromIndex(0).getAsString(), null);
}
}
}

}


};gdjs.ProfileSelectCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ProfileButton"), gdjs.ProfileSelectCode.GDProfileButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.ProfileSelectCode.GDProfileButtonObjects1.length;i<l;++i) {
    if ( gdjs.ProfileSelectCode.GDProfileButtonObjects1[i].IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.ProfileSelectCode.GDProfileButtonObjects1[k] = gdjs.ProfileSelectCode.GDProfileButtonObjects1[i];
        ++k;
    }
}
gdjs.ProfileSelectCode.GDProfileButtonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.ProfileSelectCode.GDProfileButtonObjects1 */
{gdjs.evtTools.storage.clearJSONFile("Profile" + ((gdjs.ProfileSelectCode.GDProfileButtonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.ProfileSelectCode.GDProfileButtonObjects1[0].getVariables()).getFromIndex(0).getAsString());
}
}

}


};gdjs.ProfileSelectCode.eventsList2 = function(runtimeScene) {

{


gdjs.ProfileSelectCode.eventsList0(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("ProfileButton"), gdjs.ProfileSelectCode.GDProfileButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.ProfileSelectCode.GDProfileButtonObjects1.length;i<l;++i) {
    if ( gdjs.ProfileSelectCode.GDProfileButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.ProfileSelectCode.GDProfileButtonObjects1[k] = gdjs.ProfileSelectCode.GDProfileButtonObjects1[i];
        ++k;
    }
}
gdjs.ProfileSelectCode.GDProfileButtonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.ProfileSelectCode.GDProfileButtonObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(((gdjs.ProfileSelectCode.GDProfileButtonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.ProfileSelectCode.GDProfileButtonObjects1[0].getVariables()).getFromIndex(0).getAsNumber());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Delete");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.clearJSONFile("Profile0");
}

{ //Subevents
gdjs.ProfileSelectCode.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.ProfileSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ProfileSelectCode.GDProfileButtonObjects1.length = 0;
gdjs.ProfileSelectCode.GDProfileButtonObjects2.length = 0;

gdjs.ProfileSelectCode.eventsList2(runtimeScene);
gdjs.ProfileSelectCode.GDProfileButtonObjects1.length = 0;
gdjs.ProfileSelectCode.GDProfileButtonObjects2.length = 0;


return;

}

gdjs['ProfileSelectCode'] = gdjs.ProfileSelectCode;
