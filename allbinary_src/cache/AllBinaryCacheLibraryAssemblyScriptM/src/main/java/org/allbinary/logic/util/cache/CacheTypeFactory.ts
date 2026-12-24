// Generated Code Do Not Modify
// package org.allbinary.logic.util.cache
// import org.allbinary.logic.string.StringUtil

@global export class CacheTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.util.cache.CacheTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CacheTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CacheTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CacheTypeFactory.jclinitDone = true;
        CacheTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CacheTypeFactory | null = null;
    static get instance(): CacheTypeFactory | null {
        CacheTypeFactory.jclinit();
        return CacheTypeFactory.jv_instance;
    }
    static set instance(value: CacheTypeFactory | null) {
        CacheTypeFactory.jclinit();
        CacheTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        CacheTypeFactory.jv_instance = new CacheTypeFactory().jinit_CacheTypeFactory_0();
    }
    NO_CACHE: CacheType | null = null;
    CACHE: CacheType | null = null;
    SET: CacheType | null = null;
    CACHE_VECTOR: CacheType | null = null;

    jfields_CacheTypeFactory(): void {
    this.NO_CACHE = new CacheType().jinit_CacheType_2(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING);
    this.CACHE = new CacheType().jinit_CacheType_2(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING);
    this.SET = new CacheType().jinit_CacheType_2(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, "Set");
    this.CACHE_VECTOR = new CacheType().jinit_CacheType_2(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING);
    }

    jinit_CacheTypeFactory_0(): CacheTypeFactory {
        super.jinit_JObject_0();
        this.jfields_CacheTypeFactory();
        return this;
    }
    

    static getInstance(): CacheTypeFactory | null {
        return CacheTypeFactory.instance;
    }
}

