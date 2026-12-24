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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil

@global export class PathCacheFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PathCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathCacheFactory.jclinitDone = true;
        PathCacheFactory.jclinit_pathFactory(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_pathFactory: PathCacheFactory | null = null;
    static get pathFactory(): PathCacheFactory | null {
        PathCacheFactory.jclinit();
        return PathCacheFactory.jv_pathFactory;
    }
    static set pathFactory(value: PathCacheFactory | null) {
        PathCacheFactory.jclinit();
        PathCacheFactory.jv_pathFactory = value;
    }
    static jclinit_pathFactory(): void {
        PathCacheFactory.jv_pathFactory = new PathCacheFactory().jinit_PathCacheFactory_0();
    }
    basicArrayListUtil: BasicArrayListUtil | null = null;
    hashtable: ABHashtable | null = null;

    jfields_PathCacheFactory(): void {
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    

    jinit_PathCacheFactory_0(): PathCacheFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PathCacheFactory();
        return this;
    }
    

    static getInstance(): PathCacheFactory | null {
        return PathCacheFactory.pathFactory;
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.hashtable!.size();
    }
    

    add(pathId: JInteger | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.put(pathId, list); if (JThrowable.pending !== null) return;
    }
    

    remove(pathId: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.remove1(pathId); if (JThrowable.pending !== null) return;
    }
    

    removeAll(): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.clear(); if (JThrowable.pending !== null) return;
        if (this.hashtable!.size() > 0) { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1("Did not clear")); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    getOrCreate(pathIdInteger: JInteger | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let listCanBeNull: Object | null = changetype<Object | null>(this.hashtable!.get(pathIdInteger)); if (JThrowable.pending !== null) return null;
        if (listCanBeNull == null) {
            { const jt = this.basicArrayListUtil!.getImmutableInstance(); if (JThrowable.pending !== null) return null; listCanBeNull = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<BasicArrayList | null>(listCanBeNull);
    }
}

