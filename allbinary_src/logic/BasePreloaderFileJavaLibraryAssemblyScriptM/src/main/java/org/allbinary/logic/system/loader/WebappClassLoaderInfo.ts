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
// package org.allbinary.logic.system.loader
// import org.allbinary.logic.NullUtil

@global export class WebappClassLoaderInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.loader.WebappClassLoaderInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WebappClassLoaderInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); WebappClassLoaderInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WebappClassLoaderInfo.jclinitDone = true;
        WebappClassLoaderInfo.jclinit_classLoader(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_classLoader: Object | null = null;
    static get classLoader(): Object | null {
        WebappClassLoaderInfo.jclinit();
        return WebappClassLoaderInfo.jv_classLoader;
    }
    static set classLoader(value: Object | null) {
        WebappClassLoaderInfo.jclinit();
        WebappClassLoaderInfo.jv_classLoader = value;
    }
    static jclinit_classLoader(): void {
        WebappClassLoaderInfo.jv_classLoader = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    

    jinit_WebappClassLoaderInfo_0(): WebappClassLoaderInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static setLoader(classLoader: JClassLoader | null): void {
        if (JThrowable.pending !== null) return;
        WebappClassLoaderInfo.classLoader = classLoader;
    }
    

    static getLoader(): JClassLoader | null {
        return changetype<JClassLoader | null>(WebappClassLoaderInfo.classLoader);
    }
}

