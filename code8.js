gdjs._50644_46377Code = {};
gdjs._50644_46377Code.localVariables = [];
gdjs._50644_46377Code.idToCallbackMap = new Map();
gdjs._50644_46377Code.GD_9548264_9551789Objects1= [];
gdjs._50644_46377Code.GD_9548264_9551789Objects2= [];
gdjs._50644_46377Code.GD_9549324_9547561_9550644_9546377_9512615Objects1= [];
gdjs._50644_46377Code.GD_9549324_9547561_9550644_9546377_9512615Objects2= [];
gdjs._50644_46377Code.GD_95952_9548264_9551789Objects1= [];
gdjs._50644_46377Code.GD_95952_9548264_9551789Objects2= [];
gdjs._50644_46377Code.GD_95953_9548264_9551789Objects1= [];
gdjs._50644_46377Code.GD_95953_9548264_9551789Objects2= [];
gdjs._50644_46377Code.GD_9550728_9549892Objects1= [];
gdjs._50644_46377Code.GD_9550728_9549892Objects2= [];
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1= [];
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects2= [];


gdjs._50644_46377Code.mapOfGDgdjs_9546_959550644_959546377Code_9546GD_95959548264_95959551789Objects1Objects = Hashtable.newFrom({"번쩍": gdjs._50644_46377Code.GD_9548264_9551789Objects1});
gdjs._50644_46377Code.mapOfGDgdjs_9546_959550644_959546377Code_9546GD_959595952_95959548264_95959551789Objects1Objects = Hashtable.newFrom({"_2번쩍": gdjs._50644_46377Code.GD_95952_9548264_9551789Objects1});
gdjs._50644_46377Code.mapOfGDgdjs_9546_959550644_959546377Code_9546GD_959595953_95959548264_95959551789Objects1Objects = Hashtable.newFrom({"_3번쩍": gdjs._50644_46377Code.GD_95953_9548264_9551789Objects1});
gdjs._50644_46377Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("온실"), gdjs._50644_46377Code.GD_9550728_9549892Objects1);
{for(var i = 0, len = gdjs._50644_46377Code.GD_9550728_9549892Objects1.length ;i < len;++i) {
    gdjs._50644_46377Code.GD_9550728_9549892Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("_2번쩍"), gdjs._50644_46377Code.GD_95952_9548264_9551789Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3번쩍"), gdjs._50644_46377Code.GD_95953_9548264_9551789Objects1);
gdjs.copyArray(runtimeScene.getObjects("번쩍"), gdjs._50644_46377Code.GD_9548264_9551789Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._50644_46377Code.mapOfGDgdjs_9546_959550644_959546377Code_9546GD_95959548264_95959551789Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._50644_46377Code.mapOfGDgdjs_9546_959550644_959546377Code_9546GD_959595952_95959548264_95959551789Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._50644_46377Code.mapOfGDgdjs_9546_959550644_959546377Code_9546GD_959595953_95959548264_95959551789Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15588932);
}
}
}
}
}
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("온실"), gdjs._50644_46377Code.GD_9550728_9549892Objects1);
{for(var i = 0, len = gdjs._50644_46377Code.GD_9550728_9549892Objects1.length ;i < len;++i) {
    gdjs._50644_46377Code.GD_9550728_9549892Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._50644_46377Code.GD_9550728_9549892Objects1.length ;i < len;++i) {
    gdjs._50644_46377Code.GD_9550728_9549892Objects1[i].play();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("페이드아웃"), gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1);
{for(var i = 0, len = gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length ;i < len;++i) {
    gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length ;i < len;++i) {
    gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("온실"), gdjs._50644_46377Code.GD_9550728_9549892Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50644_46377Code.GD_9550728_9549892Objects1.length;i<l;++i) {
    if ( gdjs._50644_46377Code.GD_9550728_9549892Objects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs._50644_46377Code.GD_9550728_9549892Objects1[k] = gdjs._50644_46377Code.GD_9550728_9549892Objects1[i];
        ++k;
    }
}
gdjs._50644_46377Code.GD_9550728_9549892Objects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("페이드아웃"), gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1);
{for(var i = 0, len = gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length ;i < len;++i) {
    gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[i].getBehavior("Opacity").setOpacity(gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[i].getBehavior("Opacity").getOpacity() + (1));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("페이드아웃"), gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length;i<l;++i) {
    if ( gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[i].getBehavior("Opacity").getOpacity() >= 255 ) {
        isConditionTrue_0 = true;
        gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[k] = gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1[i];
        ++k;
    }
}
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "오프닝", false);
}
}

}


};

gdjs._50644_46377Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._50644_46377Code.GD_9548264_9551789Objects1.length = 0;
gdjs._50644_46377Code.GD_9548264_9551789Objects2.length = 0;
gdjs._50644_46377Code.GD_9549324_9547561_9550644_9546377_9512615Objects1.length = 0;
gdjs._50644_46377Code.GD_9549324_9547561_9550644_9546377_9512615Objects2.length = 0;
gdjs._50644_46377Code.GD_95952_9548264_9551789Objects1.length = 0;
gdjs._50644_46377Code.GD_95952_9548264_9551789Objects2.length = 0;
gdjs._50644_46377Code.GD_95953_9548264_9551789Objects1.length = 0;
gdjs._50644_46377Code.GD_95953_9548264_9551789Objects2.length = 0;
gdjs._50644_46377Code.GD_9550728_9549892Objects1.length = 0;
gdjs._50644_46377Code.GD_9550728_9549892Objects2.length = 0;
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length = 0;
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects2.length = 0;

gdjs._50644_46377Code.eventsList0(runtimeScene);
gdjs._50644_46377Code.GD_9548264_9551789Objects1.length = 0;
gdjs._50644_46377Code.GD_9548264_9551789Objects2.length = 0;
gdjs._50644_46377Code.GD_9549324_9547561_9550644_9546377_9512615Objects1.length = 0;
gdjs._50644_46377Code.GD_9549324_9547561_9550644_9546377_9512615Objects2.length = 0;
gdjs._50644_46377Code.GD_95952_9548264_9551789Objects1.length = 0;
gdjs._50644_46377Code.GD_95952_9548264_9551789Objects2.length = 0;
gdjs._50644_46377Code.GD_95953_9548264_9551789Objects1.length = 0;
gdjs._50644_46377Code.GD_95953_9548264_9551789Objects2.length = 0;
gdjs._50644_46377Code.GD_9550728_9549892Objects1.length = 0;
gdjs._50644_46377Code.GD_9550728_9549892Objects2.length = 0;
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects1.length = 0;
gdjs._50644_46377Code.GD_9554168_9551060_9546300_9550500_9550883Objects2.length = 0;


return;

}

gdjs['_50644_46377Code'] = gdjs._50644_46377Code;
