gdjs._51656_479282_452Code = {};
gdjs._51656_479282_452Code.localVariables = [];
gdjs._51656_479282_452Code.idToCallbackMap = new Map();
gdjs._51656_479282_452Code.GDQObjects1= [];
gdjs._51656_479282_452Code.GDQObjects2= [];
gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1= [];
gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects2= [];
gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1= [];
gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects2= [];
gdjs._51656_479282_452Code.GD_9545684_9545684Objects1= [];
gdjs._51656_479282_452Code.GD_9545684_9545684Objects2= [];
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1= [];
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects2= [];
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1= [];
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects2= [];
gdjs._51656_479282_452Code.GD_9549324_9547561_9549324_9550500_9551652Objects1= [];
gdjs._51656_479282_452Code.GD_9549324_9547561_9549324_9550500_9551652Objects2= [];
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1= [];
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects2= [];


gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545453_95959545453_95959548512Objects1Objects = Hashtable.newFrom({"농농부": gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1});
gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545684_95959545684Objects1Objects = Hashtable.newFrom({"뉴뉴": gdjs._51656_479282_452Code.GD_9545684_9545684Objects1});
gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545453_95959545453_95959548512Objects1Objects = Hashtable.newFrom({"농농부": gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1});
gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545684_95959545684Objects1Objects = Hashtable.newFrom({"뉴뉴": gdjs._51656_479282_452Code.GD_9545684_9545684Objects1});
gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959549440_95959553469_959595516481Objects1Objects = Hashtable.newFrom({"선택지1": gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1});
gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959549440_95959553469_959595516482Objects1Objects = Hashtable.newFrom({"선택지2": gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1});
gdjs._51656_479282_452Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15000828);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q"), gdjs._51656_479282_452Code.GDQObjects1);
gdjs.copyArray(runtimeScene.getObjects("선택지1"), gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지2"), gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배배경"), gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배배경위"), gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1);
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GDQObjects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GDQObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부"), gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1);
gdjs.copyArray(runtimeScene.getObjects("뉴뉴"), gdjs._51656_479282_452Code.GD_9545684_9545684Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545453_95959545453_95959548512Objects1Objects, gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545684_95959545684Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14946884);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q"), gdjs._51656_479282_452Code.GDQObjects1);
gdjs.copyArray(runtimeScene.getObjects("선택지1"), gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지2"), gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배배경"), gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배배경위"), gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1);
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GDQObjects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GDQObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부"), gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1);
gdjs.copyArray(runtimeScene.getObjects("뉴뉴"), gdjs._51656_479282_452Code.GD_9545684_9545684Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545453_95959545453_95959548512Objects1Objects, gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959545684_95959545684Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.VariablesContainer.badVariable.getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("선택지1"), gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959549440_95959553469_959595516481Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14923468);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "질문3-3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("선택지2"), gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479282_452Code.mapOfGDgdjs_9546_959551656_9595479282_9595452Code_9546GD_95959549440_95959553469_959595516482Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14949452);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "질문3-4", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부"), gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length;i<l;++i) {
    if ( gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[k] = gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[i];
        ++k;
    }
}
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1 */
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[i].getBehavior("Animation").setAnimationName("Walk");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부"), gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length;i<l;++i) {
    if ( !(gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[k] = gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[i];
        ++k;
    }
}
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1 */
{for(var i = 0, len = gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length ;i < len;++i) {
    gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._51656_479282_452Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51656_479282_452Code.GDQObjects1.length = 0;
gdjs._51656_479282_452Code.GDQObjects2.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9545684_9545684Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9545684_9545684Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9549324_9547561_9549324_9550500_9551652Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9549324_9547561_9549324_9550500_9551652Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects2.length = 0;

gdjs._51656_479282_452Code.eventsList0(runtimeScene);
gdjs._51656_479282_452Code.GDQObjects1.length = 0;
gdjs._51656_479282_452Code.GDQObjects2.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516481Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9549440_9553469_95516482Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9545684_9545684Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9545684_9545684Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9545453_9545453_9548512Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9549324_9547561_9549324_9550500_9551652Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9549324_9547561_9549324_9550500_9551652Objects2.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects1.length = 0;
gdjs._51656_479282_452Code.GD_9551656_9547928_9551648_9548176_9548176_9544221_9550948Objects2.length = 0;


return;

}

gdjs['_51656_479282_452Code'] = gdjs._51656_479282_452Code;
