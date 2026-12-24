/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.animation.caption
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.color.BasicColor

@global export class CaptionAnimationHelperBase extends Animation {

    jclassName(): string {
        return "org.allbinary.animation.caption.CaptionAnimationHelperBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CaptionAnimationHelperBase.jclinitDone) return;
        const jsaved = JThrowable.take(); CaptionAnimationHelperBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CaptionAnimationHelperBase.jclinitDone = true;
        CaptionAnimationHelperBase.jclinit_INSTANCE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_INSTANCE: CaptionAnimationHelperBase | null = null;
    static get INSTANCE(): CaptionAnimationHelperBase | null {
        CaptionAnimationHelperBase.jclinit();
        return CaptionAnimationHelperBase.jv_INSTANCE;
    }
    static set INSTANCE(value: CaptionAnimationHelperBase | null) {
        CaptionAnimationHelperBase.jclinit();
        CaptionAnimationHelperBase.jv_INSTANCE = value;
    }
    static jclinit_INSTANCE(): void {
        CaptionAnimationHelperBase.jv_INSTANCE = new CaptionAnimationHelperBase().jinit_CaptionAnimationHelperBase_0();
    }

    jinit_CaptionAnimationHelperBase_0(): CaptionAnimationHelperBase {
        super.jinit_Animation_0();
        return this;
    }
    

    isShowing(): bool {
        return false;
    }
    

    tick(): void {
    }
    

    update(message: string | null, basicColor: BasicColor | null): void {
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
    }
}

