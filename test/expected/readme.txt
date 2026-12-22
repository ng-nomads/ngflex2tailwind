out: Migration completed successfully.
out: Processing completed
out: Processing file: <ROOT>/input/app/card.component.html
out: Processing file: <ROOT>/input/app/sub/other.html
out: Processing file: <ROOT>/input/app/sub/x.html
out: Processing file: <ROOT>/input/before.html
out: Processing file: <ROOT>/input/v1/t.html
out: Processing file: <ROOT>/input/v2/a.html
out: Processing file: <ROOT>/input/v3/t.html
exit: 0
=== input/app/card.component.html
<div class="flex flex-row justify-between items-center gap-[16px]">
  <span class="flex-[1_1_30%] box-border">Name</span>
  <span class="flex-[1_1_auto] box-border">Details</span>
</div>

=== input/app/sub/other.html
<div class="flex flex-row justify-between items-center gap-[16px]">
  <span class="flex-[1_1_30%] box-border">Name</span>
  <span class="flex-[1_1_auto] box-border">Details</span>
</div>

=== input/app/sub/x.html

<!-- TODO: Ngnomads:  Check conversion below, compare with git diff -->
<div class="flex flex-col w-full h-full min-w-full min-h-full box-border"></div>

=== input/before.html
<div class="flex flex-row justify-between items-center gap-[16px]">
  <span class="flex-[1_1_30%] box-border">Name</span>
  <span class="flex-[1_1_auto] box-border">Details</span>
</div>

=== input/v1/t.html

<!-- TODO: Ngnomads:  Responsive API migration not handled -->

<!-- TODO: Ngnomads:  Responsive API migration not handled -->
<div fxLayout.md="column" class="flex flex-row flex-wrap"><i fxFlexAlign="center" class="flex-[1_1_100%] box-border"></i><b class="gap-[8px] flex-[1_1_20rem] box-border"></b><u class="flex justify-center items-center"></u></div>

=== input/v2/a.html
<div class="md:flex hover:p-4 gap-x-4 flex-2 mt-2 text-red-500 flex-col" [ngClass]="{'flex-wrap': a}"></div>

=== input/v2/a.scss
.x{ @apply p-4 items-center; }

=== input/v3/t.html
<i fxFlexAlign="center"></i><b class="flex-[1_1_100%] box-border"></b><p class="flex-[0_0_auto] box-border"></p>

