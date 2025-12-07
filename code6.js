gdjs._51656_479283_453Code = {};
gdjs._51656_479283_453Code.localVariables = [];
gdjs._51656_479283_453Code.idToCallbackMap = new Map();
gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1= [];
gdjs._51656_479283_453Code.GDQ3_95953_95951Objects2= [];
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1= [];
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects2= [];
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1= [];
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects2= [];
gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1= [];
gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects2= [];
gdjs._51656_479283_453Code.GD_9512610_9512593Objects1= [];
gdjs._51656_479283_453Code.GD_9512610_9512593Objects2= [];
gdjs._51656_479283_453Code.GD_9545453_9549212Objects1= [];
gdjs._51656_479283_453Code.GD_9545453_9549212Objects2= [];
gdjs._51656_479283_453Code.GD_9549343_9547561_9548176_9544221Objects1= [];
gdjs._51656_479283_453Code.GD_9549343_9547561_9548176_9544221Objects2= [];
gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1= [];
gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects2= [];


gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959545453_95959549212Objects1Objects = Hashtable.newFrom({"농쀼": gdjs._51656_479283_453Code.GD_9545453_9549212Objects1});
gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959548740_95959551677_95959548740_95959551677Objects1Objects = Hashtable.newFrom({"빤짝빤짝": gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1});
gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959545453_95959549212Objects1Objects = Hashtable.newFrom({"농쀼": gdjs._51656_479283_453Code.GD_9545453_9549212Objects1});
gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959548740_95959551677_95959548740_95959551677Objects1Objects = Hashtable.newFrom({"빤짝빤짝": gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1});
gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959549440_95959553469_959595516483_959595953_959595951Objects1Objects = Hashtable.newFrom({"선택지3_3_1": gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1});
gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959549440_95959553469_959595516483_959595953_959595952Objects1Objects = Hashtable.newFrom({"선택지3_3_2": gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1});
gdjs._51656_479283_453Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("농쀼"), gdjs._51656_479283_453Code.GD_9545453_9549212Objects1);
gdjs.copyArray(runtimeScene.getObjects("빤짝빤짝"), gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959545453_95959549212Objects1Objects, gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959548740_95959551677_95959548740_95959551677Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15496828);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3_3_1"), gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ"), gdjs._51656_479283_453Code.GD_9512610_9512593Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ위"), gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지3_3_1"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지3_3_2"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1);
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1[i].hide(false);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15498548);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3_3_1"), gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ"), gdjs._51656_479283_453Code.GD_9512610_9512593Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ위"), gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지3_3_1"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지3_3_2"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1);
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농쀼"), gdjs._51656_479283_453Code.GD_9545453_9549212Objects1);
gdjs.copyArray(runtimeScene.getObjects("빤짝빤짝"), gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959545453_95959549212Objects1Objects, gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959548740_95959551677_95959548740_95959551677Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.VariablesContainer.badVariable.getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("선택지3_3_1"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959549440_95959553469_959595516483_959595953_959595951Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15500732);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3_3_1"), gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ"), gdjs._51656_479283_453Code.GD_9512610_9512593Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ위"), gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1);
/* Reuse gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1 */
gdjs.copyArray(runtimeScene.getObjects("선택지3_3_2"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1);
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("선택지3_3_2"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51656_479283_453Code.mapOfGDgdjs_9546_959551656_9595479283_9595453Code_9546GD_95959549440_95959553469_959595516483_959595953_959595952Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15502172);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Q3_3_1"), gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ"), gdjs._51656_479283_453Code.GD_9512610_9512593Objects1);
gdjs.copyArray(runtimeScene.getObjects("ㅂㄱ위"), gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1);
gdjs.copyArray(runtimeScene.getObjects("선택지3_3_1"), gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1);
/* Reuse gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1 */
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9512610_9512593Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9512610_9512593Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농쀼"), gdjs._51656_479283_453Code.GD_9545453_9549212Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length;i<l;++i) {
    if ( gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[k] = gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[i];
        ++k;
    }
}
gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479283_453Code.GD_9545453_9549212Objects1 */
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[i].getBehavior("Animation").setAnimationName("Walk");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농쀼"), gdjs._51656_479283_453Code.GD_9545453_9549212Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length;i<l;++i) {
    if ( !(gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[k] = gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[i];
        ++k;
    }
}
gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._51656_479283_453Code.GD_9545453_9549212Objects1 */
{for(var i = 0, len = gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length ;i < len;++i) {
    gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("농쀼"), gdjs._51656_479283_453Code.GD_9545453_9549212Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length === 0 ) ? 0 :gdjs._51656_479283_453Code.GD_9545453_9549212Objects1[0].getY()) <= 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "엔딩", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._51656_479283_453Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1.length = 0;
gdjs._51656_479283_453Code.GDQ3_95953_95951Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9545453_9549212Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9549343_9547561_9548176_9544221Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9549343_9547561_9548176_9544221Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects2.length = 0;

gdjs._51656_479283_453Code.eventsList0(runtimeScene);
gdjs._51656_479283_453Code.GDQ3_95953_95951Objects1.length = 0;
gdjs._51656_479283_453Code.GDQ3_95953_95951Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95951Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9549440_9553469_95516483_95953_95952Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9548740_9551677_9548740_9551677Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9545453_9549212Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9545453_9549212Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9549343_9547561_9548176_9544221Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9549343_9547561_9548176_9544221Objects2.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects1.length = 0;
gdjs._51656_479283_453Code.GD_9512610_9512593_9550948Objects2.length = 0;


return;

}

gdjs['_51656_479283_453Code'] = gdjs._51656_479283_453Code;
