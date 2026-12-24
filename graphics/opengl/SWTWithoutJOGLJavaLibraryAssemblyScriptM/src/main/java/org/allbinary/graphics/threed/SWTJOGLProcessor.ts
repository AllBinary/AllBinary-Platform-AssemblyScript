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
// package org.allbinary.graphics.threed
// import javax.microedition.lcdui.Font
// import javax.microedition.midlet.MIDlet

//SWTWithoutJOGL
@global export class SWTJOGLProcessor extends JObject implements JRunnable {

    jclassName(): string {
        return "org.allbinary.graphics.threed.SWTJOGLProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SWTJOGLProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); SWTJOGLProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SWTJOGLProcessor.jclinitDone = true;
        SWTJOGLProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SWTJOGLProcessor | null = null;
    static get instance(): SWTJOGLProcessor | null {
        SWTJOGLProcessor.jclinit();
        return SWTJOGLProcessor.jv_instance;
    }
    static set instance(value: SWTJOGLProcessor | null) {
        SWTJOGLProcessor.jclinit();
        SWTJOGLProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        SWTJOGLProcessor.jv_instance = new SWTJOGLProcessor().jinit_SWTJOGLProcessor_0();
    }
    glHolder: GLHolder | null = null;

    jfields_SWTJOGLProcessor(): void {
    this.glHolder = new SWTJOGLProcessor_Anon_glHolder_1().jinit_SWTJOGLProcessor_Anon_glHolder_1_0();
    }

    jinit_SWTJOGLProcessor_0(): SWTJOGLProcessor {
        super.jinit_JObject_0();
        this.jfields_SWTJOGLProcessor();
        return this;
    }
    

    static getInstance(): SWTJOGLProcessor | null {
        return SWTJOGLProcessor.instance;
    }
    

    init(display: Object | null, comp: Object | null): void {
    }
    

    isHolderCreated(): bool {
        return this.glHolder!.isCreated;
    }
    

    setRenderer(renderer: Object | null): void {
    }
    

    isJOGL(): bool {
        return false;
    }
    

    createSurface(): void {
    }
    

    onSurfaceCreated(): void {
    }
    

    onSurfaceChangedForEvent(event: Object | null): void {
    }
    

    onSurfaceChanged(): void {
    }
    

    onSurfaceChangedWH(width: i32, height: i32): void {
    }
    

    addListener(): void {
    }
    

    addListeners(midlet: MIDlet | null): void {
    }
    

    run(): void {
    }
    

    clear(): void {
    }
    

    setCustom(width: i32, height: i32, ratio: f32): void {
    }
    

    setRatioProcessor(ratioProcessor: RatioProcessor | null): void {
    }
    

    charWidth(font: Font | null, ch: u16): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    charsWidth(font: Font | null, ch: StaticArray<u16> | null, offset: i32, length: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    stringWidth(font: Font | null, str: string | null): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    substringWidth(font: Font | null, str: string | null, offset: i32, len: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
}

@global export class SWTJOGLProcessor_Anon_glHolder_1 extends GLHolder {

    jclassName(): string {
        return "org.allbinary.graphics.threed.SWTJOGLProcessor_Anon_glHolder_1";
    }
        

        jinit_SWTJOGLProcessor_Anon_glHolder_1_0(): SWTJOGLProcessor_Anon_glHolder_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_GLHolder_0();
            return this;
        }
        

        run(renderer: Object | null): void {
        }
}

