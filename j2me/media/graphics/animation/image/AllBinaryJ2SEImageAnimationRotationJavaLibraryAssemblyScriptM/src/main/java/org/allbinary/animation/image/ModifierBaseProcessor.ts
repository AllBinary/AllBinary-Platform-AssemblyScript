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
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.media.image.ImageModifierUtil

@global export class ModifierBaseProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.image.ModifierBaseProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ModifierBaseProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); ModifierBaseProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ModifierBaseProcessor.jclinitDone = true;
        ModifierBaseProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ModifierBaseProcessor | null = null;
    static get instance(): ModifierBaseProcessor | null {
        ModifierBaseProcessor.jclinit();
        return ModifierBaseProcessor.jv_instance;
    }
    static set instance(value: ModifierBaseProcessor | null) {
        ModifierBaseProcessor.jclinit();
        ModifierBaseProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        ModifierBaseProcessor.jv_instance = new ModifierBaseProcessor().jinit_ModifierBaseProcessor_0();
    }

    jinit_ModifierBaseProcessor_0(): ModifierBaseProcessor {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ModifierBaseProcessor | null {
        return ModifierBaseProcessor.instance;
    }
    

    updateColor(imageModifierUtil: ImageModifierUtil | null, originalImage: Image | null, imageToShow: Image | null, index: i32, basicColor: BasicColor | null): void {
    }
    

    updateAlpha(imageModifierUtil: ImageModifierUtil | null, originalImage: Image | null, imageToShow: Image | null, index: i32, alpha: i32): void {
    }
}

