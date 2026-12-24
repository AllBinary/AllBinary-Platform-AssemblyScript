// Generated Code Do Not Modify
// package org.allbinary.image.opengles

@global export class OpenGLStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLStrings.jclinitDone = true;
        OpenGLStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLStrings | null = null;
    static get instance(): OpenGLStrings | null {
        OpenGLStrings.jclinit();
        return OpenGLStrings.jv_instance;
    }
    static set instance(value: OpenGLStrings | null) {
        OpenGLStrings.jclinit();
        OpenGLStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLStrings.jv_instance = new OpenGLStrings().jinit_OpenGLStrings_0();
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

