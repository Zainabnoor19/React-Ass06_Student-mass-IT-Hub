import Swal from 'sweetalert2';

export const showSuccess = (message, title = 'Success!') => {
  Swal.fire({
    icon: 'success',
    title: title,
    text: message,
    timer: 2000,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
    background: '#ffffff',
    iconColor: '#8dc63f'
  });
};

export const showError = (message, title = 'Error!') => {
  Swal.fire({
    icon: 'error',
    title: title,
    text: message,
    timer: 3000,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
    background: '#ffffff',
    iconColor: '#dc2626'
  });
};

export const showWarning = (message, title = 'Warning!') => {
  Swal.fire({
    icon: 'warning',
    title: title,
    text: message,
    timer: 3000,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
    background: '#ffffff',
    iconColor: '#f59e0b'
  });
};

export const showInfo = (message, title = 'Info') => {
  Swal.fire({
    icon: 'info',
    title: title,
    text: message,
    timer: 2000,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
    background: '#ffffff',
    iconColor: '#0066b3'
  });
};

export const showConfirm = async (message, title = 'Are you sure?') => {
  const result = await Swal.fire({
    title: title,
    text: message,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#0066b3',
    cancelButtonColor: '#dc2626',
    confirmButtonText: 'Yes',
    cancelButtonText: 'Cancel',
    background: '#ffffff'
  });
  return result.isConfirmed;
};

export const showLoading = (message = 'Processing...') => {
  Swal.fire({
    title: message,
    allowOutsideClick: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    },
    background: '#ffffff'
  });
};

export const closeLoading = () => {
  Swal.close();
};