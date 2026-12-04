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
    @lazy static jv_SINGLETON: RTSFormInput | null = null;
    @lazy static js_SINGLETON: bool = false;
    static get SINGLETON(): RTSFormInput | null {
        if (!NullRTSFormInputFactory.js_SINGLETON) {
            NullRTSFormInputFactory.js_SINGLETON = true;
            NullRTSFormInputFactory.jv_SINGLETON = new RTSFormInput().jinit_RTSFormInput_1(BasicGroupFactory.getInstance()!.NONE_ARRAY);
        }
        return NullRTSFormInputFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: RTSFormInput | null) {
        NullRTSFormInputFactory.js_SINGLETON = true;
        NullRTSFormInputFactory.jv_SINGLETON = value;
    }

    jinit_NullRTSFormInputFactory_0(): NullRTSFormInputFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): RTSFormInput | null {
        return NullRTSFormInputFactory.SINGLETON;
    }
}

