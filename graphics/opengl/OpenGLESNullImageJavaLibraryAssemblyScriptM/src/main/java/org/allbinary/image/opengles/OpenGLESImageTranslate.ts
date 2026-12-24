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
// package org.allbinary.image.opengles
// import javax.microedition.khronos.opengles.GL10

@global export class OpenGLESImageTranslate extends JObject {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESImageTranslate";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLESImageTranslate.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLESImageTranslate.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLESImageTranslate.jclinitDone = true;
        OpenGLESImageTranslate.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLESImageTranslate | null = null;
    static get instance(): OpenGLESImageTranslate | null {
        OpenGLESImageTranslate.jclinit();
        return OpenGLESImageTranslate.jv_instance;
    }
    static set instance(value: OpenGLESImageTranslate | null) {
        OpenGLESImageTranslate.jclinit();
        OpenGLESImageTranslate.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLESImageTranslate.jv_instance = new OpenGLESImageTranslate().jinit_OpenGLESImageTranslate_0();
    }

    jinit_OpenGLESImageTranslate_0(): OpenGLESImageTranslate {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLESImageTranslate | null {
        return OpenGLESImageTranslate.instance;
    }
    

    translate(gl: GL10 | null, openGLESImage: OpenGLESImage | null, x: f32, y: f32): void {
        if (JThrowable.pending !== null) return;
        openGLESImage!.imageProcessor!.translate(gl, x, y); if (JThrowable.pending !== null) return;
    }
    

    translate2(gl: GL10 | null, openGLESImage: OpenGLESImage | null): void {
    }
}

