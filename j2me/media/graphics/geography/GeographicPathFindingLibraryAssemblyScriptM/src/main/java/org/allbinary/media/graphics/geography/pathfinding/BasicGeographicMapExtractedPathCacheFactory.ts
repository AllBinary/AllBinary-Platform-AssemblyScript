// Generated Code Do Not Modify
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.logic.util.cache.BaseBasicArrayListCache
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListS

@global export class BasicGeographicMapExtractedPathCacheFactory extends BaseBasicArrayListCache {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.BasicGeographicMapExtractedPathCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicGeographicMapExtractedPathCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicGeographicMapExtractedPathCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicGeographicMapExtractedPathCacheFactory.jclinitDone = true;
        BasicGeographicMapExtractedPathCacheFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BasicGeographicMapExtractedPathCacheFactory | null = null;
    static get instance(): BasicGeographicMapExtractedPathCacheFactory | null {
        BasicGeographicMapExtractedPathCacheFactory.jclinit();
        return BasicGeographicMapExtractedPathCacheFactory.jv_instance;
    }
    static set instance(value: BasicGeographicMapExtractedPathCacheFactory | null) {
        BasicGeographicMapExtractedPathCacheFactory.jclinit();
        BasicGeographicMapExtractedPathCacheFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicGeographicMapExtractedPathCacheFactory.jv_instance = new BasicGeographicMapExtractedPathCacheFactory().jinit_BasicGeographicMapExtractedPathCacheFactory_0();
    }
    maxConcurrentPaths: i32 = 0;
    maxPaths: i32 = 0;

    jfields_BasicGeographicMapExtractedPathCacheFactory(): void {
    this.maxConcurrentPaths = 0;
    this.maxPaths = 0;
    }
    

    static getInstance(): BasicGeographicMapExtractedPathCacheFactory | null {
        return BasicGeographicMapExtractedPathCacheFactory.instance;
    }
    

    jinit_BasicGeographicMapExtractedPathCacheFactory_0(): BasicGeographicMapExtractedPathCacheFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_BaseBasicArrayListCache_0();
        this.jfields_BasicGeographicMapExtractedPathCacheFactory();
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
    

    getPath(): BasicArrayList | null {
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
        list!.clear(); if (JThrowable.pending !== null) return;
        this.list!.add(list); if (JThrowable.pending !== null) return;
    }
}

