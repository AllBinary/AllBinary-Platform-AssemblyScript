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
// package org.allbinary.image.opengles
// import javax.microedition.khronos.opengles.GL10

@global export class OpenGLESImageDraw extends JObject {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESImageDraw";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLESImageDraw.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLESImageDraw.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLESImageDraw.jclinitDone = true;
        OpenGLESImageDraw.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLESImageDraw | null = null;
    static get instance(): OpenGLESImageDraw | null {
        OpenGLESImageDraw.jclinit();
        return OpenGLESImageDraw.jv_instance;
    }
    static set instance(value: OpenGLESImageDraw | null) {
        OpenGLESImageDraw.jclinit();
        OpenGLESImageDraw.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLESImageDraw.jv_instance = new OpenGLESImageDraw().jinit_OpenGLESImageDraw_0();
    }

    jinit_OpenGLESImageDraw_0(): OpenGLESImageDraw {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLESImageDraw | null {
        return OpenGLESImageDraw.instance;
    }
    

    drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
    }
    

    draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
    }
}

