gdjs._51656_479282_451Code = {};
gdjs._51656_479282_451Code.localVariables = [];
gdjs._51656_479282_451Code.idToCallbackMap = new Map();
gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1= [];
gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects2= [];
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1= [];
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects2= [];
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1= [];
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects2= [];
gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1= [];
gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects2= [];
gdjs._51656_479282_451Code.GD_9545453_9548512Objects1= [];
gdjs._51656_479282_451Code.GD_9545453_9548512Objects2= [];
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1= [];
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects2= [];
gdjs._51656_479282_451Code.GD_9549324_9547561_9551060_9550836Objects1= [];
gdjs._51656_479282_451Code.GD_9549324_9547561_9551060_9550836Objects2= [];
gdjs._51656_479282_451Code.GDNewSpriteObjects1= [];
gdjs._51656_479282_451Code.GDNewSpriteObjects2= [];
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1= [];
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects2= [];


gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959545453_95959548512Objects1Objects = Hashtable.newFrom({"농부": gdjs._51656_479282_451Code.GD_9545453_9548512Objects1});
gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959550500_95959551060_95959553080Objects1Objects = Hashtable.newFrom({"아이콘": gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1});
gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959545453_95959548512Objects1Objects = Hashtable.newFrom({"농부": gdjs._51656_479282_451Code.GD_9545453_9548512Objects1});
gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959550500_95959551060_95959553080Objects1Objects = Hashtable.newFrom({"아이콘": gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1});
gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959549440_95959553469_959595516482_959595951Objects1Objects = Hashtable.newFrom({"선택지2_1": gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1});
gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959549440_95959553469_959595516482_959595952Objects1Objects = Hashtable.newFrom({"선택지2_2": gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1});
gdjs._51656_479282_451Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("_2번째질문"), gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지2_1"), gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지2_2"), gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배경경"), gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배경지도"), gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1);
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농부"), gdjs._51656_479282_451Code.GD_9545453_9548512Objects1);
gdjs.copyArray(runtimeScene.getObjects("아이콘"), gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959545453_95959548512Objects1Objects, gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959550500_95959551060_95959553080Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.VariablesContainer.badVariable.getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농부"), gdjs._51656_479282_451Code.GD_9545453_9548512Objects1);
gdjs.copyArray(runtimeScene.getObjects("아이콘"), gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959545453_95959548512Objects1Objects, gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959550500_95959551060_95959553080Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15029636);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("_2번째질문"), gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지2_1"), gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지2_2"), gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배경경"), gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("질문지배경지도"), gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1);
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("선택지2_1"), gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959549440_95959553469_959595516482_959595951Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15032180);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "질문2->3-1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("선택지2_2"), gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479282_451Code.mapOfGDgdjs_9546_959551656_9595479282_9595451Code_9546GD_95959549440_95959553469_959595516482_959595952Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15033116);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "질문3-2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농부"), gdjs._51656_479282_451Code.GD_9545453_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length;i<l;++i) {
    if ( gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[k] = gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[i];
        ++k;
    }
}
gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479282_451Code.GD_9545453_9548512Objects1 */
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[i].getBehavior("Animation").setAnimationName("Walk");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농부"), gdjs._51656_479282_451Code.GD_9545453_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length;i<l;++i) {
    if ( !(gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[k] = gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[i];
        ++k;
    }
}
gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479282_451Code.GD_9545453_9548512Objects1 */
{for(var i = 0, len = gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length ;i < len;++i) {
    gdjs._51656_479282_451Code.GD_9545453_9548512Objects1[i].getBehavior("Animation").setAnimationName("Idle");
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

gdjs._51656_479282_451Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1.length = 0;
gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9545453_9548512Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9549324_9547561_9551060_9550836Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9549324_9547561_9551060_9550836Objects2.length = 0;
gdjs._51656_479282_451Code.GDNewSpriteObjects1.length = 0;
gdjs._51656_479282_451Code.GDNewSpriteObjects2.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects2.length = 0;

gdjs._51656_479282_451Code.eventsList0(runtimeScene);
gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects1.length = 0;
gdjs._51656_479282_451Code.GD_95952_9548264_9551704_9551656_9547928Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95951Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9549440_9553469_95516482_95952Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9550500_9551060_9553080Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9545453_9548512Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9545453_9548512Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9544221Objects2.length = 0;
gdjs._51656_479282_451Code.GD_9549324_9547561_9551060_9550836Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9549324_9547561_9551060_9550836Objects2.length = 0;
gdjs._51656_479282_451Code.GDNewSpriteObjects1.length = 0;
gdjs._51656_479282_451Code.GDNewSpriteObjects2.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects1.length = 0;
gdjs._51656_479282_451Code.GD_9551656_9547928_9551648_9548176_9544221_9551648_9546020Objects2.length = 0;


return;

}

gdjs['_51656_479282_451Code'] = gdjs._51656_479282_451Code;
