// Generated Code Do Not Modify
// package org.allbinary.game

@global export class BasicGameInfoFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.BasicGameInfoFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicGameInfoFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicGameInfoFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicGameInfoFactory.jclinitDone = true;
        BasicGameInfoFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: BasicGameInfoFactory | null = null;
    static get SINGLETON(): BasicGameInfoFactory | null {
        BasicGameInfoFactory.jclinit();
        return BasicGameInfoFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: BasicGameInfoFactory | null) {
        BasicGameInfoFactory.jclinit();
        BasicGameInfoFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        BasicGameInfoFactory.jv_SINGLETON = new BasicGameInfoFactory().jinit_BasicGameInfoFactory_0();
    }
    currentReleaseIndex: i32 = 0;
    currentDestroyIndex: i32 = 0;
    total: i32 = 0;

    jfields_BasicGameInfoFactory(): void {
    this.currentReleaseIndex = 0;
    this.currentDestroyIndex = 0;
    this.total = 0;
    }
    

    static getInstance(): BasicGameInfoFactory | null {
        return BasicGameInfoFactory.SINGLETON;
    }
    

    jinit_BasicGameInfoFactory_0(): BasicGameInfoFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicGameInfoFactory();
        return this;
    }
    

    init(total: i32): void {
        if (JThrowable.pending !== null) return;
        this.currentReleaseIndex = 0;
        this.currentDestroyIndex = 0;
        this.total = total;
    }
    

    isPeaked(): bool {
        if (this.currentDestroyIndex >= this.total) {
            return true;
        } else {
            return false;
        }
        return false;
    }
    

    howManyLeft(): i32 {
        return this.total - this.currentDestroyIndex;
    }
}

