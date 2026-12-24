// Generated Code Do Not Modify
// package org.platform
// import java.io.InputStream

@global export class OpenGLResources extends JObject {

    jclassName(): string {
        return "org.platform.OpenGLResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLResources.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLResources.jclinitDone = true;
        OpenGLResources.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLResources | null = null;
    static get instance(): OpenGLResources | null {
        OpenGLResources.jclinit();
        return OpenGLResources.jv_instance;
    }
    static set instance(value: OpenGLResources | null) {
        OpenGLResources.jclinit();
        OpenGLResources.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLResources.jv_instance = new OpenGLResources().jinit_OpenGLResources_0();
    }

    jinit_OpenGLResources_0(): OpenGLResources {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLResources | null {
        return OpenGLResources.instance;
    }
    

    init(): void {
    }
    

    isExcluded(name: string | null): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getIdentifier(name: string | null, defType: string | null, defPackage: string | null): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    openRawResource(id: i32): JInputStream | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    openRawResourceFromName(resourceName: string | null): JInputStream | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getResourceAsStream(resourceName: string | null): JInputStream | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPackageName(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

