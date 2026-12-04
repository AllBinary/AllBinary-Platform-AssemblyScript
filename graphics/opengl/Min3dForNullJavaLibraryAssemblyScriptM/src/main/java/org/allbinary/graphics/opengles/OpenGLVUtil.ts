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
    @lazy static jv_instance: OpenGLVUtil | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): OpenGLVUtil | null {
        if (!OpenGLVUtil.js_instance) {
            OpenGLVUtil.js_instance = true;
            OpenGLVUtil.jv_instance = new OpenGLVUtil().jinit_OpenGLVUtil_0();
        }
        return OpenGLVUtil.jv_instance;
    }
    static set instance(value: OpenGLVUtil | null) {
        OpenGLVUtil.js_instance = true;
        OpenGLVUtil.jv_instance = value;
    }

    jinit_OpenGLVUtil_0(): OpenGLVUtil {
        super.jinit_OpenGLVUtilBase_0();
        return this;
    }
    

    static getInstance(): OpenGLVUtil | null {
        return OpenGLVUtil.instance;
    }
}

