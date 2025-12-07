gdjs._51656_479282_45_623_451Code = {};
gdjs._51656_479282_45_623_451Code.localVariables = [];
gdjs._51656_479282_45_623_451Code.idToCallbackMap = new Map();
gdjs._51656_479282_45_623_451Code.GDQ3Objects1= [];
gdjs._51656_479282_45_623_451Code.GDQ3Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_9549324_9550500_9547561_9548176_9550528_9544221Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_9549324_9550500_9547561_9548176_9550528_9544221Objects2= [];
gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1= [];
gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects2= [];


gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959545453_95959545453_95959548512_95959548512Objects1Objects = Hashtable.newFrom({"농농부부": gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1});
gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959551677_95959551060Objects1Objects = Hashtable.newFrom({"짝이": gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1});
gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959545453_95959545453_95959548512_95959548512Objects1Objects = Hashtable.newFrom({"농농부부": gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1});
gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959551677_95959551060Objects1Objects = Hashtable.newFrom({"짝이": gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1});
gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_959595953_95959595_95959549440_95959553469_959595516481Objects1Objects = Hashtable.newFrom({"_3_선택지1": gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1});
gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_959595953_95959595_95959549440_95959553469_959595516482Objects1Objects = Hashtable.newFrom({"_3_선택지2": gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1});
gdjs._51656_479282_45_623_451Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("농농부부"), gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1);
gdjs.copyArray(runtimeScene.getObjects("짝이"), gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959545453_95959545453_95959548512_95959548512Objects1Objects, gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959551677_95959551060Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14853348);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3"), gdjs._51656_479282_45_623_451Code.GDQ3Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3_선택지1"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3_선택지2"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1);
gdjs.copyArray(runtimeScene.getObjects("검저엉배경"), gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("하위"), gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1);
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GDQ3Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GDQ3Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14854868);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3"), gdjs._51656_479282_45_623_451Code.GDQ3Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3_선택지1"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3_선택지2"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1);
gdjs.copyArray(runtimeScene.getObjects("검저엉배경"), gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("하위"), gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1);
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GDQ3Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GDQ3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부부"), gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1);
gdjs.copyArray(runtimeScene.getObjects("짝이"), gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959545453_95959545453_95959548512_95959548512Objects1Objects, gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_95959551677_95959551060Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.VariablesContainer.badVariable.getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("_3_선택지1"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_959595953_95959595_95959549440_95959553469_959595516481Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14857356);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3"), gdjs._51656_479282_45_623_451Code.GDQ3Objects1);
/* Reuse gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1 */
gdjs.copyArray(runtimeScene.getObjects("_3_선택지2"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1);
gdjs.copyArray(runtimeScene.getObjects("검저엉배경"), gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("하위"), gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1);
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GDQ3Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GDQ3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("_3_선택지2"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479282_45_623_451Code.mapOfGDgdjs_9546_959551656_9595479282_959545_9595623_9595451Code_9546GD_959595953_95959595_95959549440_95959553469_959595516482Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14859132);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3"), gdjs._51656_479282_45_623_451Code.GDQ3Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3_선택지1"), gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1);
/* Reuse gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1 */
gdjs.copyArray(runtimeScene.getObjects("검저엉배경"), gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1);
gdjs.copyArray(runtimeScene.getObjects("하위"), gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1);
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GDQ3Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GDQ3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부부"), gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length;i<l;++i) {
    if ( !(gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[k] = gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[i];
        ++k;
    }
}
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1 */
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부부"), gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length;i<l;++i) {
    if ( gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[k] = gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[i];
        ++k;
    }
}
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1 */
{for(var i = 0, len = gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length ;i < len;++i) {
    gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[i].getBehavior("Animation").setAnimationName("Walk");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농농부부"), gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length === 0 ) ? 0 :gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1[0].getY()) <= 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "엔딩", false);
}
}

}


};

gdjs._51656_479282_45_623_451Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51656_479282_45_623_451Code.GDQ3Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GDQ3Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9549324_9550500_9547561_9548176_9550528_9544221Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9549324_9550500_9547561_9548176_9550528_9544221Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects2.length = 0;

gdjs._51656_479282_45_623_451Code.eventsList0(runtimeScene);
gdjs._51656_479282_45_623_451Code.GDQ3Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GDQ3Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516481Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_95953_9595_9549440_9553469_95516482Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9551677_9551060Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9544160_9551200_9550633_9548176_9544221Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9545453_9545453_9548512_9548512Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9549324_9550500_9547561_9548176_9550528_9544221Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9549324_9550500_9547561_9548176_9550528_9544221Objects2.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects1.length = 0;
gdjs._51656_479282_45_623_451Code.GD_9554616_9550948Objects2.length = 0;


return;

}

gdjs['_51656_479282_45_623_451Code'] = gdjs._51656_479282_45_623_451Code;
