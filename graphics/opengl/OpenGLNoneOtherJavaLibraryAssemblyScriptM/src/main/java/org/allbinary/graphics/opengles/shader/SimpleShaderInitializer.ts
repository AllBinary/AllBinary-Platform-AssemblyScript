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
// package org.allbinary.graphics.opengles.shader

@global export class SimpleShaderInitializer extends ShaderInitializer {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.SimpleShaderInitializer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SimpleShaderInitializer.jclinitDone) return;
        const jsaved = JThrowable.take(); SimpleShaderInitializer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SimpleShaderInitializer.jclinitDone = true;
        SimpleShaderInitializer.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: SimpleShaderInitializer | null = null;
    static get instanceC(): SimpleShaderInitializer | null {
        SimpleShaderInitializer.jclinit();
        return SimpleShaderInitializer.jv_instanceC;
    }
    static set instanceC(value: SimpleShaderInitializer | null) {
        SimpleShaderInitializer.jclinit();
        SimpleShaderInitializer.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        SimpleShaderInitializer.jv_instanceC = new SimpleShaderInitializer().jinit_SimpleShaderInitializer_0();
    }

    jinit_SimpleShaderInitializer_0(): SimpleShaderInitializer {
        super.jinit_ShaderInitializer_0();
        return this;
    }
    

    static getInstance(): SimpleShaderInitializer | null {
        return SimpleShaderInitializer.instanceC;
    }
}

