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
// package org.allbinary.animation.image
// import javax.microedition.lcdui.Image
// import org.allbinary.media.image.ImageModifierUtil

@global export class AlphaProcessor extends ModifierBaseProcessor {

    jclassName(): string {
        return "org.allbinary.animation.image.AlphaProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AlphaProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); AlphaProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AlphaProcessor.jclinitDone = true;
        AlphaProcessor.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: AlphaProcessor | null = null;
    static get instanceC(): AlphaProcessor | null {
        AlphaProcessor.jclinit();
        return AlphaProcessor.jv_instanceC;
    }
    static set instanceC(value: AlphaProcessor | null) {
        AlphaProcessor.jclinit();
        AlphaProcessor.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        AlphaProcessor.jv_instanceC = new AlphaProcessor().jinit_AlphaProcessor_0();
    }

    jinit_AlphaProcessor_0(): AlphaProcessor {
        super.jinit_ModifierBaseProcessor_0();
        return this;
    }
    

    static getInstance(): AlphaProcessor | null {
        return AlphaProcessor.instanceC;
    }
    

    updateAlpha(imageModifierUtil: ImageModifierUtil | null, originalImage: Image | null, imageToShow: Image | null, index: i32, alpha: i32): void {
        if (JThrowable.pending !== null) return;
        imageModifierUtil!.setAlpha(originalImage, imageToShow, index, alpha); if (JThrowable.pending !== null) return;
    }
}

