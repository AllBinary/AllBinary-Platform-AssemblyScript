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
// package org.allbinary.device

@global export class OpenGLESGraphicsCompositeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.device.OpenGLESGraphicsCompositeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLESGraphicsCompositeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLESGraphicsCompositeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLESGraphicsCompositeFactory.jclinitDone = true;
        OpenGLESGraphicsCompositeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLESGraphicsCompositeFactory | null = null;
    static get instance(): OpenGLESGraphicsCompositeFactory | null {
        OpenGLESGraphicsCompositeFactory.jclinit();
        return OpenGLESGraphicsCompositeFactory.jv_instance;
    }
    static set instance(value: OpenGLESGraphicsCompositeFactory | null) {
        OpenGLESGraphicsCompositeFactory.jclinit();
        OpenGLESGraphicsCompositeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLESGraphicsCompositeFactory.jv_instance = new OpenGLESGraphicsCompositeFactory().jinit_OpenGLESGraphicsCompositeFactory_0();
    }
    openGLESGraphicsFactory: OpenGLESGraphicsFactory | null = null;

    jfields_OpenGLESGraphicsCompositeFactory(): void {
    this.openGLESGraphicsFactory = new OpenGLESGraphicsFactory().jinit_OpenGLESGraphicsFactory_0();
    }

    jinit_OpenGLESGraphicsCompositeFactory_0(): OpenGLESGraphicsCompositeFactory {
        super.jinit_JObject_0();
        this.jfields_OpenGLESGraphicsCompositeFactory();
        return this;
    }
    

    static getInstance(): OpenGLESGraphicsCompositeFactory | null {
        return OpenGLESGraphicsCompositeFactory.instance;
    }
    

    set(openGLESGraphicsFactory: OpenGLESGraphicsFactory | null): void {
        if (JThrowable.pending !== null) return;
        this.openGLESGraphicsFactory = openGLESGraphicsFactory;
    }
    

    get(): OpenGLESGraphicsFactory | null {
        return this.openGLESGraphicsFactory;
    }
}

