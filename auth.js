function checkAuth() {
  const isLogin = localStorage.getItem('isLogin');
  if (isLogin !== 'true') {
    window.location.replace('login.html');
  }
}

function logout() {
  Swal.fire({
    title: 'ออกจากระบบ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'ออกจากระบบ',
    cancelButtonText: 'ยกเลิก'
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem('isLogin');
      window.location.replace('login.html');
    }
  });
}
