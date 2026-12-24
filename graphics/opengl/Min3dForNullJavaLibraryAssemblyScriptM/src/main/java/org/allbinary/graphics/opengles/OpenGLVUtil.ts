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
// package org.allbinary.graphics.opengles

@global export class OpenGLVUtil extends OpenGLVUtilBase {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLVUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLVUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLVUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLVUtil.jclinitDone = true;
        OpenGLVUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLVUtil | null = null;
    static get instance(): OpenGLVUtil | null {
        OpenGLVUtil.jclinit();
        return OpenGLVUtil.jv_instance;
    }
    static set instance(value: OpenGLVUtil | null) {
        OpenGLVUtil.jclinit();
        OpenGLVUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLVUtil.jv_instance = new OpenGLVUtil().jinit_OpenGLVUtil_0();
    }

    jinit_OpenGLVUtil_0(): OpenGLVUtil {
        super.jinit_OpenGLVUtilBase_0();
        return this;
    }
    

    static getInstance(): OpenGLVUtil | null {
        return OpenGLVUtil.instance;
    }
}

