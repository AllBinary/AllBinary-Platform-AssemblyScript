// Generated Code Do Not Modify
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.logic.util.cache.BaseBasicArrayListCache
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListS

@global export class BasicGeographicMapExtractedPathCacheFactory extends BaseBasicArrayListCache {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.BasicGeographicMapExtractedPathCacheFactory";
    }
    @lazy static jv_instance: BasicGeographicMapExtractedPathCacheFactory | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): BasicGeographicMapExtractedPathCacheFactory | null {
        if (!BasicGeographicMapExtractedPathCacheFactory.js_instance) {
            BasicGeographicMapExtractedPathCacheFactory.js_instance = true;
            BasicGeographicMapExtractedPathCacheFactory.jv_instance = new BasicGeographicMapExtractedPathCacheFactory().jinit_BasicGeographicMapExtractedPathCacheFactory_0();
        }
        return BasicGeographicMapExtractedPathCacheFactory.jv_instance;
    }
    static set instance(value: BasicGeographicMapExtractedPathCacheFactory | null) {
        BasicGeographicMapExtractedPathCacheFactory.js_instance = true;
        BasicGeographicMapExtractedPathCacheFactory.jv_instance = value;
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
        super.jinit_BaseBasicArrayListCache_0();
        this.jfields_BasicGeographicMapExtractedPathCacheFactory();
        return this;
    }
    

    init(maxConcurrentPaths: i32, maxPaths: i32): void {
        if (maxConcurrentPaths != this.maxConcurrentPaths) {
            for (let index: i32 = maxConcurrentPaths; index >= this.maxConcurrentPaths; index--) {
                this.list!.add(new BasicArrayListS().jinit_BasicArrayListS_1(maxPaths)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.maxConcurrentPaths = maxConcurrentPaths;
        } if (JThrowable.pending !== null) return;
        this.maxPaths = maxPaths;
    }
    

    getPath(): BasicArrayList | null {
        if (this.list!.size() > 0) {
            return changetype<BasicArrayList | null>(this.list!.removeAt(0));
        } else {
            return new BasicArrayListS().jinit_BasicArrayListS_1(this.maxPaths);
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    release(list: BasicArrayList | null): void {
        list!.clear(); if (JThrowable.pending !== null) return;
        this.list!.add(list); if (JThrowable.pending !== null) return;
    }
}

