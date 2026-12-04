// Generated Code Do Not Modify
// package org.platform.graphics
// import org.allbinary.image.opengles.OpenGLImageUtilBase

@global export class OpenGLImageUtil extends OpenGLImageUtilBase {

    jclassName(): string {
        return "org.platform.graphics.OpenGLImageUtil";
    }
    @lazy static jv_instance: OpenGLImageUtil | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): OpenGLImageUtil | null {
        if (!OpenGLImageUtil.js_instance) {
            OpenGLImageUtil.js_instance = true;
            OpenGLImageUtil.jv_instance = new OpenGLImageUtil().jinit_OpenGLImageUtil_0();
        }
        return OpenGLImageUtil.jv_instance;
    }
    static set instance(value: OpenGLImageUtil | null) {
        OpenGLImageUtil.js_instance = true;
        OpenGLImageUtil.jv_instance = value;
    }

    jinit_OpenGLImageUtil_0(): OpenGLImageUtil {
        super.jinit_OpenGLImageUtilBase_0();
        return this;
    }
    

    static getInstance(): OpenGLImageUtil | null {
        return OpenGLImageUtil.instance;
    }
}

