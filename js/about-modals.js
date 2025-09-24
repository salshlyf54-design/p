$(document).ready(function(){
    // فتح المودال الأول وجلب محتواه عبر Ajax
    $('#openModal1').click(function(){
        $('#modalBody').html('<div class="text-center p-5"><span class="spinner-border text-success"></span></div>');
        $('#mainModal').modal('show');
        $.get('modal-content1.html', function(data){
            $('#modalBody').html(data);
        });
    });
    // فتح المودال الثاني وجلب محتواه عبر Ajax
    $('#openModal2').click(function(){
        $('#modalBody').html('<div class="text-center p-5"><span class="spinner-border text-primary"></span></div>');
        $('#mainModal').modal('show');
        $.get('modal-content2.html', function(data){
            $('#modalBody').html(data);
        });
    });
    // مثال على تحريك عنصر باستخدام jQuery
    $('#animateBtn').click(function(){
        $('#animateBox').animate({
            width: 'toggle',
            opacity: 'toggle'
        }, 700);
    });
});
