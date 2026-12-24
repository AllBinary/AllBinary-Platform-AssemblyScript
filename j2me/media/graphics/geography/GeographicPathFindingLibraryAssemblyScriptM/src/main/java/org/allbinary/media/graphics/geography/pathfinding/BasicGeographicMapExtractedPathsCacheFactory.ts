// Generated Code Do Not Modify
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.util.cache.BaseBasicArrayListCache
// import org.allbinary.util.BasicArrayListS

@global export class BasicGeographicMapExtractedPathsCacheFactory extends BaseBasicArrayListCache {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.BasicGeographicMapExtractedPathsCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicGeographicMapExtractedPathsCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicGeographicMapExtractedPathsCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicGeographicMapExtractedPathsCacheFactory.jclinitDone = true;
        BasicGeographicMapExtractedPathsCacheFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BasicGeographicMapExtractedPathsCacheFactory | null = null;
    static get instance(): BasicGeographicMapExtractedPathsCacheFactory | null {
        BasicGeographicMapExtractedPathsCacheFactory.jclinit();
        return BasicGeographicMapExtractedPathsCacheFactory.jv_instance;
    }
    static set instance(value: BasicGeographicMapExtractedPathsCacheFactory | null) {
        BasicGeographicMapExtractedPathsCacheFactory.jclinit();
        BasicGeographicMapExtractedPathsCacheFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicGeographicMapExtractedPathsCacheFactory.jv_instance = new BasicGeographicMapExtractedPathsCacheFactory().jinit_BasicGeographicMapExtractedPathsCacheFactory_0();
    }
    maxConcurrentPaths: i32 = 0;
    maxPaths: i32 = 0;

    jfields_BasicGeographicMapExtractedPathsCacheFactory(): void {
    this.maxConcurrentPaths = 0;
    this.maxPaths = 0;
    }
    

    static getInstance(): BasicGeographicMapExtractedPathsCacheFactory | null {
        return BasicGeographicMapExtractedPathsCacheFactory.instance;
    }
    

    jinit_BasicGeographicMapExtractedPathsCacheFactory_0(): BasicGeographicMapExtractedPathsCacheFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_BaseBasicArrayListCache_0();
        this.jfields_BasicGeographicMapExtractedPathsCacheFactory();
        return this;
    }
    

    init(maxConcurrentPaths: i32, maxPaths: i32): void {
        if (JThrowable.pending !== null) return;
        if (maxConcurrentPaths != this.maxConcurrentPaths) {
            for (let index: i32 = maxConcurrentPaths; index >= this.maxConcurrentPaths; index--) {
                this.list!.add(new BasicArrayListS().jinit_BasicArrayListS_1(maxPaths)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.maxConcurrentPaths = maxConcurrentPaths;
        } if (JThrowable.pending !== null) return;
        this.maxPaths = maxPaths;
    }
    

    getPaths(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        if (this.list!.size() > 0) { if (JThrowable.pending !== null) return null;
            return changetype<BasicArrayList | null>(this.list!.removeAt(0));
        } else { if (JThrowable.pending !== null) return null;
            return new BasicArrayListS().jinit_BasicArrayListS_1(this.maxPaths);
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    release(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            jnp<BasicGeographicMapExtractedPathCacheFactory | null>(BasicGeographicMapExtractedPathCacheFactory.getInstance()).release(changetype<BasicArrayList | null>(list!.get(index))); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        list!.clear(); if (JThrowable.pending !== null) return;
        this.list!.add(list); if (JThrowable.pending !== null) return;
    }
}

