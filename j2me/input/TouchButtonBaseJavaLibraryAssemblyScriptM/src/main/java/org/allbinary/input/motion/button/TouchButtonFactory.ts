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
// package org.allbinary.input.motion.button
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil

@global export class TouchButtonFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchButtonFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchButtonFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchButtonFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchButtonFactory.jclinitDone = true;
        TouchButtonFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: TouchButtonFactory | null = null;
    static get SINGLETON(): TouchButtonFactory | null {
        TouchButtonFactory.jclinit();
        return TouchButtonFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: TouchButtonFactory | null) {
        TouchButtonFactory.jclinit();
        TouchButtonFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        TouchButtonFactory.jv_SINGLETON = new TouchButtonFactory().jinit_TouchButtonFactory_0();
    }
    LIST: BasicArrayList | null = null;
    list: BasicArrayList | null = null;
    savedList: BasicArrayList | null = null;
    saved: bool = false;

    jfields_TouchButtonFactory(): void {
    this.LIST = jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
    this.list = this.LIST;
    this.savedList = this.LIST;
    this.saved = false;
    }
    

    static getInstance(): TouchButtonFactory | null {
        return TouchButtonFactory.SINGLETON;
    }
    

    jinit_TouchButtonFactory_0(): TouchButtonFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TouchButtonFactory();
        return this;
    }
    

    defaultList(): void {
        if (JThrowable.pending !== null) return;
        this.list = this.LIST;
        this.toggle(false, this.LIST); if (JThrowable.pending !== null) return;
    }
    

    toggle(save: bool, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        if (list != jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance()) { if (JThrowable.pending !== null) return;
            this.savedList = list;
            if (!this.saved) {
                this.list = this.savedList;
            }
        } else { if (JThrowable.pending !== null) return;
            if (save) {
                if (!this.saved) {
                    this.saved = true;
                    this.savedList = this.list;
                    this.list = this.LIST;
                } else {
                }
            } else {
                this.list = this.savedList;
                this.saved = false;
            }
        } if (JThrowable.pending !== null) return;
    }
    

    setList(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        if (list == null) {
            { JThrowable.raise(new JException().jinit_JException_1("Null List")); return; }
        } if (JThrowable.pending !== null) return;
        this.list = list;
    }
    

    getList(): BasicArrayList | null {
        return this.list;
    }
}

