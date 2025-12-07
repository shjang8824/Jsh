gdjs._50724_54532_45789Code = {};
gdjs._50724_54532_45789Code.localVariables = [];
gdjs._50724_54532_45789Code.idToCallbackMap = new Map();
gdjs._50724_54532_45789Code.GDEnterTextObjects1= [];
gdjs._50724_54532_45789Code.GDEnterTextObjects2= [];
gdjs._50724_54532_45789Code.GD_9548372_9549437_9551076Objects1= [];
gdjs._50724_54532_45789Code.GD_9548372_9549437_9551076Objects2= [];
gdjs._50724_54532_45789Code.GDNewVideoObjects1= [];
gdjs._50724_54532_45789Code.GDNewVideoObjects2= [];
gdjs._50724_54532_45789Code.GD_9548152_9551677_9548152_9551677Objects1= [];
gdjs._50724_54532_45789Code.GD_9548152_9551677_9548152_9551677Objects2= [];


gdjs._50724_54532_45789Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs._50724_54532_45789Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs._50724_54532_45789Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs._50724_54532_45789Code.GDNewVideoObjects1[i].play();
}
}
{for(var i = 0, len = gdjs._50724_54532_45789Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs._50724_54532_45789Code.GDNewVideoObjects1[i].setPlaybackSpeed(0.8);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EnterText"), gdjs._50724_54532_45789Code.GDEnterTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50724_54532_45789Code.GDEnterTextObjects1.length;i<l;++i) {
    if ( !(gdjs._50724_54532_45789Code.GDEnterTextObjects1[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs._50724_54532_45789Code.GDEnterTextObjects1[k] = gdjs._50724_54532_45789Code.GDEnterTextObjects1[i];
        ++k;
    }
}
gdjs._50724_54532_45789Code.GDEnterTextObjects1.length = k;
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2질문시작", false);
}
}

}


};

gdjs._50724_54532_45789Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._50724_54532_45789Code.GDEnterTextObjects1.length = 0;
gdjs._50724_54532_45789Code.GDEnterTextObjects2.length = 0;
gdjs._50724_54532_45789Code.GD_9548372_9549437_9551076Objects1.length = 0;
gdjs._50724_54532_45789Code.GD_9548372_9549437_9551076Objects2.length = 0;
gdjs._50724_54532_45789Code.GDNewVideoObjects1.length = 0;
gdjs._50724_54532_45789Code.GDNewVideoObjects2.length = 0;
gdjs._50724_54532_45789Code.GD_9548152_9551677_9548152_9551677Objects1.length = 0;
gdjs._50724_54532_45789Code.GD_9548152_9551677_9548152_9551677Objects2.length = 0;

gdjs._50724_54532_45789Code.eventsList0(runtimeScene);
gdjs._50724_54532_45789Code.GDEnterTextObjects1.length = 0;
gdjs._50724_54532_45789Code.GDEnterTextObjects2.length = 0;
gdjs._50724_54532_45789Code.GD_9548372_9549437_9551076Objects1.length = 0;
gdjs._50724_54532_45789Code.GD_9548372_9549437_9551076Objects2.length = 0;
gdjs._50724_54532_45789Code.GDNewVideoObjects1.length = 0;
gdjs._50724_54532_45789Code.GDNewVideoObjects2.length = 0;
gdjs._50724_54532_45789Code.GD_9548152_9551677_9548152_9551677Objects1.length = 0;
gdjs._50724_54532_45789Code.GD_9548152_9551677_9548152_9551677Objects2.length = 0;


return;

}

gdjs['_50724_54532_45789Code'] = gdjs._50724_54532_45789Code;
