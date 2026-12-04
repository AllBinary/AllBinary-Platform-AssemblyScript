// Generated Code Do Not Modify
// package org.platform
// import java.io.InputStream

@global export class OpenGLResources extends JObject {

    jclassName(): string {
        return "org.platform.OpenGLResources";
    }
    @lazy static jv_instance: OpenGLResources | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): OpenGLResources | null {
        if (!OpenGLResources.js_instance) {
            OpenGLResources.js_instance = true;
            OpenGLResources.jv_instance = new OpenGLResources().jinit_OpenGLResources_0();
        }
        return OpenGLResources.jv_instance;
    }
    static set instance(value: OpenGLResources | null) {
        OpenGLResources.js_instance = true;
        OpenGLResources.jv_instance = value;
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
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    getIdentifier(name: string | null, defType: string | null, defPackage: string | null): i32 {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    openRawResource(id: i32): JInputStream | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    openRawResourceFromName(resourceName: string | null): JInputStream | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getResourceAsStream(resourceName: string | null): JInputStream | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPackageName(): string | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

