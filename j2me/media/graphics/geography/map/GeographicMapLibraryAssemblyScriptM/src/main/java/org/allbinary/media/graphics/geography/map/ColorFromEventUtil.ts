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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory

@global export class ColorFromEventUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.ColorFromEventUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ColorFromEventUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ColorFromEventUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ColorFromEventUtil.jclinitDone = true;
        ColorFromEventUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ColorFromEventUtil | null = null;
    static get instance(): ColorFromEventUtil | null {
        ColorFromEventUtil.jclinit();
        return ColorFromEventUtil.jv_instance;
    }
    static set instance(value: ColorFromEventUtil | null) {
        ColorFromEventUtil.jclinit();
        ColorFromEventUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ColorFromEventUtil.jv_instance = new ColorFromEventUtil().jinit_ColorFromEventUtil_0();
    }
    YELLOW: BasicColor | null = null;
    COLOR_INT: i32 = 0;

    jfields_ColorFromEventUtil(): void {
    this.YELLOW = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).YELLOW;
    this.COLOR_INT = this.YELLOW!.intValue();
    }

    jinit_ColorFromEventUtil_0(): ColorFromEventUtil {
        super.jinit_JObject_0();
        this.jfields_ColorFromEventUtil();
        return this;
    }
    

    static getInstance(): ColorFromEventUtil | null {
        return ColorFromEventUtil.instance;
    }
    

    getForegroundColor(gameCanvasInterface: AllBinaryGameCanvas | null): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        let color: BasicColor | null = this.YELLOW;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(gameCanvasInterface!.getLayerManager()); if (JThrowable.pending !== null) return null;
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return null;
        if (geographicMapInterface != null) {
            let foregroundBasicColor: BasicColor | null = geographicMapInterface!.getForegroundBasicColor(); if (JThrowable.pending !== null) return null;
            color = foregroundBasicColor;
        } if (JThrowable.pending !== null) return null;
        return color;
    }
}

