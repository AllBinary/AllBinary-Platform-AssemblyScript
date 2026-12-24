/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.graphics.color

@global export class ColorTemperatureUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.color.ColorTemperatureUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ColorTemperatureUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ColorTemperatureUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ColorTemperatureUtil.jclinitDone = true;
        ColorTemperatureUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ColorTemperatureUtil | null = null;
    static get instance(): ColorTemperatureUtil | null {
        ColorTemperatureUtil.jclinit();
        return ColorTemperatureUtil.jv_instance;
    }
    static set instance(value: ColorTemperatureUtil | null) {
        ColorTemperatureUtil.jclinit();
        ColorTemperatureUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ColorTemperatureUtil.jv_instance = new ColorTemperatureUtil().jinit_ColorTemperatureUtil_0();
    }
    basicColorFactory: BasicColorFactory | null = null;

    jfields_ColorTemperatureUtil(): void {
    this.basicColorFactory = BasicColorFactory.getInstance();
    }

    jinit_ColorTemperatureUtil_0(): ColorTemperatureUtil {
        super.jinit_JObject_0();
        this.jfields_ColorTemperatureUtil();
        return this;
    }
    

    static getInstance(): ColorTemperatureUtil | null {
        return ColorTemperatureUtil.instance;
    }
    

    getBasicColor(thirdTemp: i32): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        let basicColor: BasicColor | null = this.basicColorFactory!.RED;
        if (thirdTemp > 3700) {
            basicColor = this.basicColorFactory!.PURPLE;
        } else if (thirdTemp > 3200) {
            basicColor = this.basicColorFactory!.BLUE;
        } else if (thirdTemp > 2700) {
            basicColor = this.basicColorFactory!.PUCE;
        } else if (thirdTemp > 2200) {
            basicColor = this.basicColorFactory!.WHITE;
        } else if (thirdTemp > 1700) {
            basicColor = this.basicColorFactory!.GREEN;
        } else if (thirdTemp > 1200) {
            basicColor = this.basicColorFactory!.YELLOW;
        } else if (thirdTemp > 700) {
            basicColor = this.basicColorFactory!.ORANGE;
        }
        return basicColor;
    }
}

