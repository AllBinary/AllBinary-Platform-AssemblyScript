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
// package org.allbinary.platform.graphics
// import javax.microedition.lcdui.Image

@global export class PlatformBitmapBaseFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.platform.graphics.PlatformBitmapBaseFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PlatformBitmapBaseFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PlatformBitmapBaseFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PlatformBitmapBaseFactory.jclinitDone = true;
        PlatformBitmapBaseFactory.jclinit_NULL_PLATFORM_BITMAP_BASE_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PLATFORM_BITMAP_BASE_FACTORY: PlatformBitmapBaseFactory | null = null;
    static get NULL_PLATFORM_BITMAP_BASE_FACTORY(): PlatformBitmapBaseFactory | null {
        PlatformBitmapBaseFactory.jclinit();
        return PlatformBitmapBaseFactory.jv_NULL_PLATFORM_BITMAP_BASE_FACTORY;
    }
    static set NULL_PLATFORM_BITMAP_BASE_FACTORY(value: PlatformBitmapBaseFactory | null) {
        PlatformBitmapBaseFactory.jclinit();
        PlatformBitmapBaseFactory.jv_NULL_PLATFORM_BITMAP_BASE_FACTORY = value;
    }
    static jclinit_NULL_PLATFORM_BITMAP_BASE_FACTORY(): void {
        PlatformBitmapBaseFactory.jv_NULL_PLATFORM_BITMAP_BASE_FACTORY = new PlatformBitmapBaseFactory().jinit_PlatformBitmapBaseFactory_0();
    }

    jinit_PlatformBitmapBaseFactory_0(): PlatformBitmapBaseFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    createBitmap(image: Image | null): PlatformBitmapBase | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

