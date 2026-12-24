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
// package org.allbinary.data.resource
// import java.io.InputStream
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonSeps
// import org.allbinary.string.CommonStrings

//J2SE - J2ME
@global export class ResourceUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.data.resource.ResourceUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ResourceUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ResourceUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ResourceUtil.jclinitDone = true;
        ResourceUtil.jclinit_classLoader(); if (JThrowable.pending !== null) return;
        ResourceUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_classLoader: Object | null = null;
    static get classLoader(): Object | null {
        ResourceUtil.jclinit();
        return ResourceUtil.jv_classLoader;
    }
    static set classLoader(value: Object | null) {
        ResourceUtil.jclinit();
        ResourceUtil.jv_classLoader = value;
    }
    static jclinit_classLoader(): void {
        ResourceUtil.jv_classLoader = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    @lazy static jv_instance: ResourceUtil | null = null;
    static get instance(): ResourceUtil | null {
        ResourceUtil.jclinit();
        return ResourceUtil.jv_instance;
    }
    static set instance(value: ResourceUtil | null) {
        ResourceUtil.jclinit();
        ResourceUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ResourceUtil.jv_instance = new ResourceUtil().jinit_ResourceUtil_0();
    }
    logUtil: LogUtil | null = null;

    jfields_ResourceUtil(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    static getInstance(): ResourceUtil | null {
        return ResourceUtil.instance;
    }
    

    jinit_ResourceUtil_0(): ResourceUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ResourceUtil();
        return this;
    }
    

    setLoadingPaths(path: string | null, ext: string | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(jnp<CommonStrings | null>(CommonStrings.getInstance()).NOT_IMPLEMENTED, this, "setLoadingPaths"); if (JThrowable.pending !== null) return;
    }
    

    setClassLoader(classLoader: JClassLoader | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Resource Loader: ")).append(jnp(JObject.jclassOf(classLoader)).getName())), this, "setClassLoader"); if (JThrowable.pending !== null) return;
        ResourceUtil.classLoader = classLoader;
    }
    

    getResourceAsStream(resource: string | null): JInputStream | null {
        if (JThrowable.pending !== null) return null;
        let inputStream: JInputStream | null = this.getResourceAsStreamAtStart(resource, 2); if (JThrowable.pending !== null) return null;
        if (inputStream == null) {
            { const jt = this.getResourceAsStreamAtStart(resource, 1); if (JThrowable.pending !== null) return null; inputStream = jt; }; if (JThrowable.pending !== null) return null;
            if (inputStream == null) {
                { JThrowable.raise(new JException().jinit_JException_1(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Unable to obtain: ")).append(resource)))); return null; }
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return inputStream;
    }
    

    getResourceAsStreamAtStart(resource: string | null, startIndex: i32): JInputStream | null {
        if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        let index: i32 = JString.indexOf1(resource, commonSeps!.COLON); if (JThrowable.pending !== null) return null;
        let resourcePath: string | null = JString.substring1(resource, index + startIndex); if (JThrowable.pending !== null) return null;
        let inputStream: JInputStream | null = jnp(JObject.jclassOf(resource)).getResourceAsStream(resourcePath); if (JThrowable.pending !== null) return null;
        if (inputStream != null) {
            return inputStream;
        }
        let classLoader: JClassLoader | null = changetype<JClassLoader | null>(ResourceUtil.classLoader);
        { const jt = classLoader!.getResourceAsStream(resourcePath); if (JThrowable.pending !== null) return null; inputStream = jt; }; if (JThrowable.pending !== null) return null;
        if (inputStream != null) {
            return inputStream;
        }
        { const jt = jnp(jnp(JThread.currentThread()).getContextClassLoader()).getResourceAsStream(resourcePath); if (JThrowable.pending !== null) return null; inputStream = jt; }; if (JThrowable.pending !== null) return null;
        if (inputStream != null) {
            return inputStream;
        }
        return inputStream;
    }
    

    addResource(resource: string | null, value: JInteger | null): void {
    }
}

