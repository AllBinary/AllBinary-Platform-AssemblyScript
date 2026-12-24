// Generated Code Do Not Modify
// package org.allbinary.graphics.displayable
// import javax.microedition.lcdui.Image

@global export class ScreenRelationalUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.ScreenRelationalUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ScreenRelationalUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ScreenRelationalUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ScreenRelationalUtil.jclinitDone = true;
        ScreenRelationalUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ScreenRelationalUtil | null = null;
    static get instance(): ScreenRelationalUtil | null {
        ScreenRelationalUtil.jclinit();
        return ScreenRelationalUtil.jv_instance;
    }
    static set instance(value: ScreenRelationalUtil | null) {
        ScreenRelationalUtil.jclinit();
        ScreenRelationalUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ScreenRelationalUtil.jv_instance = new ScreenRelationalUtil().jinit_ScreenRelationalUtil_0();
    }

    jinit_ScreenRelationalUtil_0(): ScreenRelationalUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ScreenRelationalUtil | null {
        return ScreenRelationalUtil.instance;
    }
    

    getScaleImage(image: Image | null): f32 {
        if (JThrowable.pending !== null) return 0.0;
        return this.getScaleWH(image!.getWidth(), image!.getHeight());
    }
    

    getScaleWH(aWidth: i32, aHeight: i32): f32 {
        if (JThrowable.pending !== null) return 0.0;
        return this.getScaleWHA(aWidth, aHeight, 20);
    }
    

    getScaleWHA(aWidth: i32, aHeight: i32, add_: i32): f32 {
        if (JThrowable.pending !== null) return 0.0;
        let displayInfoSingleton: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return 0.0;
        let last: StaticArray<i32> | null = displayInfoSingleton!.getLast(); if (JThrowable.pending !== null) return 0.0;
        let width: f32 = (<f32>(JArrays.get(last, displayInfoSingleton!.WIDTH))); if (JThrowable.pending !== null) return 0.0;
        let height: f32 = (<f32>(JArrays.get(last, displayInfoSingleton!.HEIGHT))); if (JThrowable.pending !== null) return 0.0;
        let largestSize: f32 = width;
        if (largestSize < height) {
            largestSize = height;
        }
        let scale: f32 = (largestSize) / (<f32>(aWidth)); if (JThrowable.pending !== null) return 0.0;
        return scale;
    }
    

    getScaledHeight(aWidth: i32, aHeight: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return JMath.toInt((this.getScaleWH(aWidth, aHeight) * (<f32>(aHeight))));
    }
    

    getScaledHeightAdd(aWidth: i32, aHeight: i32, add_: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return JMath.toInt((this.getScaleWHA(aWidth, aHeight, add_) * (<f32>(aHeight))));
    }
}

