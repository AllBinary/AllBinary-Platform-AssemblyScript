// Generated Code Do Not Modify
// package org.allbinary.logic.util.cache

@global export class PoolTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.util.cache.PoolTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PoolTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PoolTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PoolTypeFactory.jclinitDone = true;
        PoolTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PoolTypeFactory | null = null;
    static get instance(): PoolTypeFactory | null {
        PoolTypeFactory.jclinit();
        return PoolTypeFactory.jv_instance;
    }
    static set instance(value: PoolTypeFactory | null) {
        PoolTypeFactory.jclinit();
        PoolTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PoolTypeFactory.jv_instance = new PoolTypeFactory().jinit_PoolTypeFactory_0();
    }
    VECTOR_POOL: PoolType | null = null;

    jfields_PoolTypeFactory(): void {
    this.VECTOR_POOL = new PoolType().jinit_PoolType_1(jnp<CacheTypeFactory | null>(CacheTypeFactory.getInstance()).NO_CACHE);
    }

    jinit_PoolTypeFactory_0(): PoolTypeFactory {
        super.jinit_JObject_0();
        this.jfields_PoolTypeFactory();
        return this;
    }
    

    static getInstance(): PoolTypeFactory | null {
        return PoolTypeFactory.instance;
    }
}

