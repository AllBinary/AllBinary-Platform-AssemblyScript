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
// package org.allbinary.graphics

@global export class ScreenCaptureFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.ScreenCaptureFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ScreenCaptureFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ScreenCaptureFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ScreenCaptureFactory.jclinitDone = true;
        ScreenCaptureFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ScreenCapture | null = null;
    static get instance(): ScreenCapture | null {
        ScreenCaptureFactory.jclinit();
        return ScreenCaptureFactory.jv_instance;
    }
    static set instance(value: ScreenCapture | null) {
        ScreenCaptureFactory.jclinit();
        ScreenCaptureFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ScreenCaptureFactory.jv_instance = ScreenCaptureNoneFactory.getInstance();
    }

    jinit_ScreenCaptureFactory_0(): ScreenCaptureFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ScreenCapture | null {
        return ScreenCaptureFactory.instance;
    }
}

