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
// package org.allbinary.graphics.opengles

@global export class OpenGLFeatureUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLFeatureUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLFeatureUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLFeatureUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLFeatureUtil.jclinitDone = true;
        OpenGLFeatureUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLFeatureUtil | null = null;
    static get instance(): OpenGLFeatureUtil | null {
        OpenGLFeatureUtil.jclinit();
        return OpenGLFeatureUtil.jv_instance;
    }
    static set instance(value: OpenGLFeatureUtil | null) {
        OpenGLFeatureUtil.jclinit();
        OpenGLFeatureUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLFeatureUtil.jv_instance = new OpenGLFeatureUtil().jinit_OpenGLFeatureUtil_0();
    }
    

    static getInstance(): OpenGLFeatureUtil | null {
        return OpenGLFeatureUtil.instance;
    }
    

    jinit_OpenGLFeatureUtil_0(): OpenGLFeatureUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    isAnyThreed(): bool {
        return false;
    }
}

