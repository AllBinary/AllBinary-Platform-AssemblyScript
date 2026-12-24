/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.input.form
// import org.allbinary.game.identification.BasicGroupFactory

@global export class NullRTSFormInputFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.form.NullRTSFormInputFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullRTSFormInputFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullRTSFormInputFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullRTSFormInputFactory.jclinitDone = true;
        NullRTSFormInputFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RTSFormInput | null = null;
    static get SINGLETON(): RTSFormInput | null {
        NullRTSFormInputFactory.jclinit();
        return NullRTSFormInputFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: RTSFormInput | null) {
        NullRTSFormInputFactory.jclinit();
        NullRTSFormInputFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullRTSFormInputFactory.jv_SINGLETON = new RTSFormInput().jinit_RTSFormInput_1(jnp<BasicGroupFactory | null>(BasicGroupFactory.getInstance()).NONE_ARRAY);
    }

    jinit_NullRTSFormInputFactory_0(): NullRTSFormInputFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): RTSFormInput | null {
        return NullRTSFormInputFactory.SINGLETON;
    }
}

