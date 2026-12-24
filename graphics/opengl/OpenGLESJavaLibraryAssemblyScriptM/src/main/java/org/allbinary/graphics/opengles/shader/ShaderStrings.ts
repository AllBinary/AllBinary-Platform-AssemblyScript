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

@global export class ShaderStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.ShaderStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ShaderStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); ShaderStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ShaderStrings.jclinitDone = true;
        ShaderStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShaderStrings | null = null;
    static get instance(): ShaderStrings | null {
        ShaderStrings.jclinit();
        return ShaderStrings.jv_instance;
    }
    static set instance(value: ShaderStrings | null) {
        ShaderStrings.jclinit();
        ShaderStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        ShaderStrings.jv_instance = new ShaderStrings().jinit_ShaderStrings_0();
    }
    NO_PROGRAM_HANDLE: string | null = null;
    UNIFORM_BLOCK_HANDLE: string | null = null;
    UNIFORM_HANDLE: string | null = null;
    UNIFORM_ATTRIBUTE_HANDLE: string | null = null;

    jfields_ShaderStrings(): void {
    this.NO_PROGRAM_HANDLE = "No program handle";
    this.UNIFORM_BLOCK_HANDLE = "Uniform Block Handle: ";
    this.UNIFORM_HANDLE = "Uniform Handle: ";
    this.UNIFORM_ATTRIBUTE_HANDLE = "Uniform Attribute Handle: ";
    }

    jinit_ShaderStrings_0(): ShaderStrings {
        super.jinit_JObject_0();
        this.jfields_ShaderStrings();
        return this;
    }
    

    static getInstance(): ShaderStrings | null {
        return ShaderStrings.instance;
    }
}

