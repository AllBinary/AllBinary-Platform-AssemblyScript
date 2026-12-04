// Generated Code Do Not Modify
// package org.allbinary.image.opengles

@global export class OpenGLStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLStrings";
    }
    @lazy static jv_instance: OpenGLStrings | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): OpenGLStrings | null {
        if (!OpenGLStrings.js_instance) {
            OpenGLStrings.js_instance = true;
            OpenGLStrings.jv_instance = new OpenGLStrings().jinit_OpenGLStrings_0();
        }
        return OpenGLStrings.jv_instance;
    }
    static set instance(value: OpenGLStrings | null) {
        OpenGLStrings.js_instance = true;
        OpenGLStrings.jv_instance = value;
    }
    GL_ERROR_LABEL: string | null = null;
    SET: string | null = null;

    jfields_OpenGLStrings(): void {
    this.GL_ERROR_LABEL = "GLError: ";
    this.SET = "set(GL10)";
    }

    jinit_OpenGLStrings_0(): OpenGLStrings {
        super.jinit_JObject_0();
        this.jfields_OpenGLStrings();
        return this;
    }
    

    static getInstance(): OpenGLStrings | null {
        return OpenGLStrings.instance;
    }
}

