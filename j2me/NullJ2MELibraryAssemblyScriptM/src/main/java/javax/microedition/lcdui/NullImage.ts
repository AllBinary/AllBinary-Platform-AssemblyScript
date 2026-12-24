/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package javax.microedition.lcdui

@global export class NullImage extends JObject {

    jclassName(): string {
        return "javax.microedition.lcdui.NullImage";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullImage.jclinitDone) return;
        const jsaved = JThrowable.take(); NullImage.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullImage.jclinitDone = true;
        NullImage.jclinit_NULL_IMAGE_ARRAY(); if (JThrowable.pending !== null) return;
        NullImage.jclinit_NULL_IMAGE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_IMAGE_ARRAY: StaticArray<Image | null> | null = null;
    static get NULL_IMAGE_ARRAY(): StaticArray<Image | null> | null {
        NullImage.jclinit();
        return NullImage.jv_NULL_IMAGE_ARRAY;
    }
    static set NULL_IMAGE_ARRAY(value: StaticArray<Image | null> | null) {
        NullImage.jclinit();
        NullImage.jv_NULL_IMAGE_ARRAY = value;
    }
    static jclinit_NULL_IMAGE_ARRAY(): void {
        NullImage.jv_NULL_IMAGE_ARRAY = new StaticArray<Image | null>(0);
    }
    @lazy static jv_NULL_IMAGE: Image | null = null;
    static get NULL_IMAGE(): Image | null {
        NullImage.jclinit();
        return NullImage.jv_NULL_IMAGE;
    }
    static set NULL_IMAGE(value: Image | null) {
        NullImage.jclinit();
        NullImage.jv_NULL_IMAGE = value;
    }
    static jclinit_NULL_IMAGE(): void {
        NullImage.jv_NULL_IMAGE = new Image().jinit_Image_0();
    }

    jinit_NullImage_0(): NullImage {
        super.jinit_JObject_0();
        return this;
    }
}

